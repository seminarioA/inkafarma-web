// Total del pedido: precio x cantidad, más S/ 10 si es delivery
document.addEventListener("change", () => {
  let total = 0;
  document.querySelectorAll(".producto").forEach((p) => {
    total += p.dataset.precio * p.querySelector("select").value;
  });
  if (total > 0 && document.querySelector("#delivery").checked) total += 10;
  document.querySelectorAll(".total").forEach((t) => (t.textContent = "S/ " + total));
});
