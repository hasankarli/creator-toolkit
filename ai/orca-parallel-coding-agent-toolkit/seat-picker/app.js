const selected = new Set();
const pricePerSeat = 12;
let total = 0;

for (const id of ["A1", "A2", "A3"]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = id;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    if (selected.has(id)) {
      selected.delete(id);
    } else {
      selected.add(id);
    }
    total += pricePerSeat;
    button.setAttribute("aria-pressed", String(selected.has(id)));
    renderSummary();
  });
  document.querySelector("#seats").append(button);
}

function renderSummary() {
  const count = selected.size;
  document.querySelector("#count").textContent = `${count} ${count === 1 ? "seat" : "seats"} selected`;
  document.querySelector("#total").textContent = `$${total.toFixed(2)}`;
  document.querySelector("#checkout").disabled = total === 0;
}
