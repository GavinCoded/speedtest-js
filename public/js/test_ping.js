import { CFG } from "./config.js";

function avg(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function calc_jitter(samples) {
  const sorted = [...samples].sort((a, b) => a - b);
  const diffs = sorted.slice(1).map((v, i) => Math.abs(v - sorted[i]));
  return diffs.length ? avg(diffs) : 0;
}

export async function run_ping(on_update) {
  const pings = [];

  for (let i = 0; i < CFG.ping_rounds; i++) {
    const t0 = performance.now();
    await fetch("/api/ping");
    const rtt = performance.now() - t0;
    pings.push(rtt);
    if (on_update) on_update(rtt, i, CFG.ping_rounds);
  }

  const sorted = [...pings].sort((a, b) => a - b);

  return {
    avg: avg(pings),
    jitter: calc_jitter(pings),
    min: sorted[0],
    max: sorted.at(-1),
  };
}
