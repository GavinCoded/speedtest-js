import { run_all } from "./run_test.js";
import { set_btn } from "./ui.js";
import { show_summary } from "./summary.js";

const btn = document.getElementById("start-btn");
let running = false;

btn.addEventListener("click", async () => {
  if (running) return;
  running = true;
  set_btn("Testing...", true);

  try {
    const res = await run_all();
    show_summary(res.dl, res.ul, res.ping);
  } catch (err) {
    console.error("test_failed:", err);
  }

  set_btn("Test Again", false);
  running = false;
});
