import { fmt_mbps, fmt_ms } from "./fmt.js";

const test_view = document.getElementById("test-view");
const summary_view = document.getElementById("summary-view");

export function show_summary(dl, ul, ping) {
  summary_view.innerHTML = `
    <div class="summary-hero">
      <div class="summary-stat">
        <div class="val">${fmt_mbps(dl)} <span class="sunit">Mbps</span></div>
        <div class="lbl">Download</div>
      </div>
      <div class="summary-divider"></div>
      <div class="summary-stat">
        <div class="val">${fmt_mbps(ul)} <span class="sunit">Mbps</span></div>
        <div class="lbl">Upload</div>
      </div>
    </div>
    <div class="summary-details">
      <div>Ping <span>${fmt_ms(ping.avg)} ms</span></div>
      <div>Jitter <span>${fmt_ms(ping.jitter)} ms</span></div>
    </div>
    <button id="retest-btn" class="contrast">Test Again</button>`;

  test_view.classList.add("hidden");
  summary_view.classList.remove("hidden");

  document.getElementById("retest-btn").addEventListener("click", hide_summary);
}

export function hide_summary() {
  summary_view.classList.add("hidden");
  test_view.classList.remove("hidden");
}
