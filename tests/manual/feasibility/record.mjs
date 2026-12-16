// Feasibility harness: drives the unmodified wgc-capture helper.
// LF_HELPER and LF_OUT override the bundle layout (../bin, ../results).
// node record.mjs <label> <scene> <seconds> [--window] [--system] [--mic] [--tone=HZ]
//                 [--webcam-name=NAME] [--kill-at=S] [--eof-at=S] [--software] [--fps=N] [--no-scene]
import { spawn, execFileSync, execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const results = path.resolve(process.env.LF_OUT ?? path.join(here, "..", "results"));
fs.mkdirSync(results, { recursive: true });
const HELPER = process.env.LF_HELPER ?? path.join(here, "..", "bin", "wgc-capture.exe");
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

const [label, scene, seconds, ...flags] = process.argv.slice(2);
const has = (f) => flags.includes(f);
const val = (f) => flags.find((x) => x.startsWith(f + "="))?.split("=")[1];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ps = (script) => execFileSync("powershell", ["-NoProfile", "-Command", script], { encoding: "utf8" }).trim();

const useWindow = has("--window");
let edge, profile;
if (!has("--no-scene")) {
	profile = path.join(results, `edge-${process.pid}-${Math.random().toString(36).slice(2, 8)}`);
	const url = pathToFileURL(path.join(here, "scene.html")).href + `?scene=${scene}` + (val("--tone") ? `&tone=${val("--tone")}` : "");
	edge = spawn(EDGE, [
		`--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
		"--autoplay-policy=no-user-gesture-required",
		...(useWindow ? [`--app=${url}`, "--window-size=1100,750", "--window-position=100,50"] : ["--kiosk", url, "--edge-kiosk-type=fullscreen"]),
	], { stdio: "ignore" });
	await sleep(3500);
}

const out = path.join(results, `${label}.mp4`);
fs.rmSync(out, { force: true });
const config = {
	schemaVersion: 2, recordingId: 1, sourceType: "display", sourceId: "screen:0:0", displayId: 0,
	outputPath: out, fps: Number(val("--fps") ?? 30), captureCursor: true,
	captureSystemAudio: has("--system"), captureMic: has("--mic"), microphoneDeviceId: "default",
	webcamEnabled: flags.some((f) => f.startsWith("--webcam-name=")), webcamDeviceName: val("--webcam-name") ?? "",
	preferSoftwareEncoder: has("--software"),
};
if (useWindow) {
	const hwnd = ps(`(Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*${path.basename(profile)}*' } | ForEach-Object { (Get-Process -Id $_.ProcessId -ErrorAction SilentlyContinue).MainWindowHandle } | Where-Object { $_ -ne 0 } | Select-Object -First 1)`);
	if (!hwnd) throw new Error("test window not found");
	Object.assign(config, { sourceType: "window", sourceId: `window:${hwnd}:0`, windowHandle: String(hwnd) });
}

const log = [];
const t0 = Date.now();
const note = (s) => log.push(`[${((Date.now() - t0) / 1000).toFixed(2)}] ${s}`);
note("config " + JSON.stringify(config));
const child = spawn(HELPER, [JSON.stringify(config)], { stdio: ["pipe", "pipe", "pipe"] });
let started;
const startedPromise = new Promise((r) => (started = r));
for (const [name, stream] of [["out", child.stdout], ["err", child.stderr]]) {
	stream.on("data", (d) => {
		for (const line of d.toString().split(/\r?\n/).filter(Boolean)) {
			note(`${name} ${line}`);
			if (line.includes('"recording-started"')) started(Date.now());
		}
	});
}
const exited = new Promise((r) => {
	child.on("exit", (code, signal) => r({ code, signal }));
	child.on("error", (e) => (note(`ERROR could not start helper: ${e.message}`), r({ code: "spawn-error", signal: e.code })));
});
const startAt = await Promise.race([startedPromise, exited.then(() => null), sleep(20000).then(() => null)]);

const samples = [];
let sampler, stopRequestedAt = null, endedBy = "none";
if (startAt) {
	// CPU seconds of the helper and GPU engine load attributed to its PID.
	const sample = () => execFile("powershell", ["-NoProfile", "-Command",
		`$p=Get-Process -Id ${child.pid} -ErrorAction SilentlyContinue; $e=@{}; (Get-Counter '\\GPU Engine(pid_${child.pid}_*)\\Utilization Percentage' -ErrorAction SilentlyContinue).CounterSamples | ForEach-Object { if($_.InstanceName -match 'luid_\\w+?_(0x[0-9a-f]+)_phys.*engtype_(.*)$'){ $k=$matches[1]+':'+$matches[2]; $e[$k]+=$_.CookedValue } }; @{t=(Get-Date).ToString('o');cpu=$p.TotalProcessorTime.TotalSeconds;ws=$p.WorkingSet64;gpu=$e} | ConvertTo-Json -Compress`],
		(err, stdout) => { try { samples.push(JSON.parse(stdout)); } catch {} });
	sample();
	sampler = setInterval(sample, 5000);
	const killAt = val("--kill-at"), eofAt = val("--eof-at");
	await sleep(Number(killAt ?? eofAt ?? seconds) * 1000);
	stopRequestedAt = Date.now();
	if (killAt) { endedBy = "kill"; child.kill("SIGKILL"); }
	else if (eofAt) { endedBy = "stdin-eof"; child.stdin.end(); }
	else { endedBy = "stop"; child.stdin.write("stop\n"); }
}
const exit = await Promise.race([exited, sleep(60000).then(() => (child.kill("SIGKILL"), { code: "timeout" }))]);
clearInterval(sampler);
if (edge) {
	try { execFileSync("taskkill", ["/PID", String(edge.pid), "/T", "/F"], { stdio: "ignore" }); } catch {}
	await sleep(1500);
	try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 }); }
	catch (e) { note(`profile not removed: ${e.code} ${profile}`); }
}

let cpuPercent = null;
if (samples.length > 1) {
	samples.sort((a, b) => a.t.localeCompare(b.t));
	const a = samples[0], b = samples.filter((s) => s.cpu != null).at(-1);
	cpuPercent = +((100 * (b.cpu - a.cpu)) / ((new Date(b.t) - new Date(a.t)) / 1000) / os.cpus().length).toFixed(1);
}
const gpu = {};
for (const s of samples) for (const [k, v] of Object.entries(s.gpu ?? {})) (gpu[k] ??= []).push(v);
const summary = {
	label, scene, endedBy, exit, secondsRecorded: stopRequestedAt ? (stopRequestedAt - startAt) / 1000 : 0,
	stopMs: stopRequestedAt ? log.length && Date.now() - stopRequestedAt : null,
	bytes: fs.existsSync(out) ? fs.statSync(out).size : 0,
	cpuPercentOfMachine: cpuPercent,
	workingSetMB: samples.length ? Math.round(Math.max(...samples.map((s) => s.ws ?? 0)) / 1048576) : null,
	gpuAvgPercent: Object.fromEntries(Object.entries(gpu).map(([k, v]) => [k, +(v.reduce((x, y) => x + y, 0) / samples.length).toFixed(1)]).filter(([, v]) => v >= 0.5)),
};
delete summary.stopMs;
fs.writeFileSync(path.join(results, `${label}.log`), log.join("\n") + "\n");
fs.writeFileSync(path.join(results, `${label}.json`), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary));
console.log(log.filter((l) => /event|ERROR|WARN/.test(l)).join("\n"));
