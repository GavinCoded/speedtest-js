import { CFG } from "./config.js";
import { to_mbps, to_bytes, elapsed_s, elapsed_ms } from "./calc.js";

function mk_payload() {
  const data = new Uint8Array(to_bytes(CFG.ul_chunk_mb));
  for (let i = 0; i < data.length; i += 4096) {
    data[i] = Math.random() * 256;
  }
  return data;
}

function ul_once(data) {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.onload = () => resolve(data.length);
    xhr.open("POST", "/api/upload");
    xhr.send(data);
  });
}

export async function run_ul(on_update) {
  const payload = mk_payload();
  let total = 0;
  const t0 = performance.now();

  while (elapsed_ms(t0) < CFG.ul_duration) {
    total += await ul_once(payload);
    const mbps = to_mbps(total, elapsed_s(t0));
    if (on_update) on_update(mbps, elapsed_ms(t0) / CFG.ul_duration);
  }

  return { mbps: to_mbps(total, elapsed_s(t0)), bytes: total, elapsed: elapsed_s(t0) };
}
