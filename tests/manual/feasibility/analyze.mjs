// node analyze.mjs <file.mp4> [toneHz]  -> streams, decode errors, keyframes, seek, audio level
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";

const [file, toneHz] = process.argv.slice(2);
const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 1 << 30, ...opts });
const probe = JSON.parse(run("ffprobe", ["-v", "error", "-show_format", "-show_streams", "-of", "json", file]).stdout || "{}");
const duration = Number(probe.format?.duration ?? 0);
const out = {
	bytes: fs.statSync(file).size,
	duration,
	totalKbps: Math.round(Number(probe.format?.bit_rate ?? 0) / 1000),
	streams: (probe.streams ?? []).map((s) => ({
		type: s.codec_type, codec: s.codec_name, profile: s.profile,
		...(s.codec_type === "video"
			? { size: `${s.width}x${s.height}`, fps: s.avg_frame_rate, color: `${s.color_space}/${s.color_range}` }
			: { rate: s.sample_rate, channels: s.channels }),
		kbps: Math.round(Number(s.bit_rate ?? 0) / 1000), duration: Number(s.duration ?? 0),
	})),
};
const decode = run("ffmpeg", ["-v", "error", "-i", file, "-f", "null", "-"]);
out.decodeExit = decode.status;
out.decodeErrors = decode.stderr.split("\n").filter(Boolean).slice(0, 5);

const packets = run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "packet=pts_time,flags", "-of", "csv=p=0", file]).stdout.trim().split("\n");
const keys = packets.filter((l) => l.split(",")[1]?.startsWith("K")).map((l) => Number(l.split(",")[0]));
const gaps = keys.slice(1).map((k, i) => k - keys[i]);
out.videoFrames = packets.length;
out.maxKeyframeGap = gaps.length ? +Math.max(...gaps).toFixed(2) : null;

out.seek = [0.25, 0.5, 0.9].map((f) => {
	const r = run("ffmpeg", ["-v", "error", "-ss", String(duration * f), "-i", file, "-frames:v", "1", "-f", "null", "-"]);
	return r.status === 0 && !r.stderr.trim();
});

if (out.streams.some((s) => s.type === "audio")) {
	const rate = 48000;
	const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-map", "0:a:0", "-ac", "1", "-ar", String(rate), "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
	const x = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4);
	let peak = 0, sum = 0;
	for (const v of x) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
	const db = (v) => +(20 * Math.log10(v + 1e-12)).toFixed(1);
	out.audio = { peakDb: db(peak), rmsDb: db(Math.sqrt(sum / x.length)) };
	if (toneHz) {
		// Goertzel amplitude per 100 ms block at the tone and at an off-tone reference.
		const amp = (start, n, hz) => {
			const c = 2 * Math.cos((2 * Math.PI * hz) / rate);
			let a = 0, b = 0;
			for (let i = start; i < start + n; i++) [a, b] = [x[i] + c * a - b, a];
			return (2 * Math.sqrt(Math.max(0, a * a + b * b - c * a * b))) / n;
		};
		const n = rate / 10, on = [], ref = [];
		for (let s = 0; s + n <= x.length; s += n) { on.push(amp(s, n, +toneHz)); ref.push(amp(s, n, +toneHz * 1.37)); }
		const pct = (arr, p) => [...arr].sort((a, b) => a - b)[Math.floor(p * (arr.length - 1))] ?? 0;
		out.audio.tone = { hz: +toneHz, p90Db: db(pct(on, 0.9)), referenceP90Db: db(pct(ref, 0.9)), blocksAboveMinus50: on.filter((v) => db(v) > -50).length, blocks: on.length };
	}
}
console.log(JSON.stringify(out));
