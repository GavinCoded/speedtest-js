import { CFG } from "./config.js";

const fill = document.getElementById("gauge-fill");
const val_el = document.getElementById("gauge-val");
const unit_el = document.getElementById("gauge-unit");

export function set_gauge(pct) {
  const clamped = Math.min(Math.max(pct, 0), 100);
  const offset = CFG.arc_len * (1 - clamped / 100);
  fill.style.strokeDashoffset = offset;
}

export function set_gauge_val(text, unit) {
  val_el.textContent = text;
  unit_el.textContent = unit || "Mbps";
  const len = String(text).length;
  if (len > 5) val_el.style.fontSize = "1.6rem";
  else if (len > 4) val_el.style.fontSize = "2rem";
  else if (len > 3) val_el.style.fontSize = "2.4rem";
  else val_el.style.fontSize = "";
}

export function rst_gauge() {
  fill.style.strokeDashoffset = CFG.arc_len;
  val_el.textContent = "0";
  unit_el.textContent = "Mbps";
}
