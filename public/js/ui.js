const phase_el = document.getElementById("test-phase");
const btn = document.getElementById("start-btn");

export function set_phase(text) {
  phase_el.textContent = text;
}

export function set_result(id, val) {
  document.getElementById(`val-${id}`).textContent = val;
}

export function set_btn(text, disabled) {
  btn.textContent = text;
  btn.disabled = disabled;
}

export function set_active_card(id) {
  document.querySelectorAll(".result-card").forEach((c) => {
    c.classList.remove("active");
  });
  if (id) {
    document.getElementById(`card-${id}`)?.classList.add("active");
  }
}
