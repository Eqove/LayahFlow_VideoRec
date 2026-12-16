// node playcheck.mjs <file.mp4>  -> does Edge (headless) open, seek and play it?
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const EDGE = process.env.LF_EDGE ?? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const file = path.resolve(process.argv[2]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = path.join(path.dirname(file), `edge-play-${process.pid}-${Math.random().toString(36).slice(2, 8)}`);
fs.mkdirSync(profile, { recursive: true });
const page = path.join(profile, "player.html");
fs.writeFileSync(page, `<video muted preload="auto" src="${pathToFileURL(file).href}"></video>`);
const edge = spawn(EDGE, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--autoplay-policy=no-user-gesture-required", pathToFileURL(page).href], { stdio: "ignore" });

let result = { ok: false };
let ws;
try {
	const portFile = path.join(profile, "DevToolsActivePort");
	for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100);
	const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
	let target;
	for (let i = 0; i < 50 && !target; i++) {
		target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page" && t.url.endsWith("player.html"));
		if (!target) await sleep(100);
	}
	ws = new WebSocket(target.webSocketDebuggerUrl);
	await new Promise((r, j) => ((ws.onopen = r), (ws.onerror = j)));
	const expression = `(async () => {
		for (let i = 0; i < 100 && !document.querySelector("video"); i++) await new Promise((r) => setTimeout(r, 100));
		const v = document.querySelector("video");
		const wait = (name) => new Promise((r, j) => { v.addEventListener(name, r, { once: true }); v.addEventListener("error", () => j(new Error("media error " + v.error?.code)), { once: true }); setTimeout(() => j(new Error("timeout " + name)), 15000); });
		if (v.error) throw new Error("media error " + v.error.code);
		if (v.readyState < 1) await wait("loadedmetadata");
		const duration = v.duration, seeks = [];
		for (const f of [0.9, 0.25, 0.5]) { const p = wait("seeked"); v.currentTime = duration * f; await p; seeks.push(Math.abs(v.currentTime - duration * f) < 0.5); }
		const from = v.currentTime; await v.play(); await new Promise((r) => setTimeout(r, 2000));
		return { ok: seeks.every(Boolean) && v.currentTime - from > 1, duration, seeks, playedSeconds: +(v.currentTime - from).toFixed(2), decodedFrames: v.getVideoPlaybackQuality().totalVideoFrames };
	})()`;
	result = await new Promise((resolve) => {
		ws.onmessage = (m) => {
			const d = JSON.parse(m.data);
			if (d.id !== 1) return;
			resolve(d.result.exceptionDetails ? { ok: false, error: d.result.exceptionDetails.exception?.description?.split("\n")[0] } : d.result.result.value);
		};
		ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
		setTimeout(() => resolve({ ok: false, error: "evaluation timeout" }), 60000);
	});
} catch (e) {
	result = { ok: false, error: String(e.message ?? e) };
} finally {
	ws?.close();
	// The whole tree: child processes keep the profile locked.
	try { execFileSync("taskkill", ["/PID", String(edge.pid), "/T", "/F"], { stdio: "ignore" }); } catch {}
	await sleep(1500);
	try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 }); }
	catch (e) { console.error(`profile not removed: ${e.code} ${profile}`); }
}
console.log(JSON.stringify(result));
