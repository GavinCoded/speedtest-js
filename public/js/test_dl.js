import { CFG } from "./config.js";
import { to_mbps, elapsed_s, elapsed_ms } from "./calc.js";

async function dl_once() {
  const url = `/api/download?size=${CFG.dl_chunk_mb}&t=${Date.now()}`;
  const res = await fetch(url);
  const reader = res.body.getReader();
  let bytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.length;
  }

  return bytes;
}

export async function run_dl(on_update) {
  let total = 0;
  const t0 = performance.now();

  while (elapsed_ms(t0) < CFG.dl_duration) {
    total += await dl_once();
    const mbps = to_mbps(total, elapsed_s(t0));
    if (on_update) on_update(mbps, elapsed_ms(t0) / CFG.dl_duration);
  }

  return { mbps: to_mbps(total, elapsed_s(t0)), bytes: total, elapsed: elapsed_s(t0) };
}
