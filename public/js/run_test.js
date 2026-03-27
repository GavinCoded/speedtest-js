import { CFG } from "./config.js";
import { run_ping } from "./test_ping.js";
import { run_dl } from "./test_dl.js";
import { run_ul } from "./test_ul.js";
import { set_gauge, set_gauge_val, rst_gauge } from "./gauge.js";
import { set_phase, set_result, set_active_card } from "./ui.js";
import { fmt_ms, fmt_mbps } from "./fmt.js";

function to_pct(mbps) {
  const max = Math.log10(CFG.log_scale_max);
  return Math.min((Math.log10(mbps + 1) / max) * 100, 100);
}

export async function run_all() {
  rst_gauge();

  set_phase("Testing ping...");
  set_active_card("ping");
  const ping = await run_ping((rtt) => {
    set_gauge_val(fmt_ms(rtt), "ms");
    set_gauge(Math.min((rtt / CFG.gauge_ping_ceil) * 100, 100));
  });
  set_result("ping", fmt_ms(ping.avg));
  set_result("jitter", fmt_ms(ping.jitter));

  set_phase("Testing download...");
  set_active_card("dl");
  const dl = await run_dl((mbps) => {
    set_gauge_val(fmt_mbps(mbps));
    set_gauge(to_pct(mbps));
  });
  set_result("dl", fmt_mbps(dl.mbps));

  set_phase("Testing upload...");
  set_active_card("ul");
  const ul = await run_ul((mbps) => {
    set_gauge_val(fmt_mbps(mbps));
    set_gauge(to_pct(mbps));
  });
  set_result("ul", fmt_mbps(ul.mbps));

  set_phase("Complete");
  set_active_card(null);

  return { dl: dl.mbps, ul: ul.mbps, ping };
}
