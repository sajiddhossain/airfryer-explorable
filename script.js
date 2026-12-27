// ========== ESEMPIO: uno slider che cambia un disegno ==========
// Lo schema è sempre lo stesso:
// 1. prendo gli elementi della pagina con il loro id
// 2. ascolto quando lo slider si muove
// 3. leggo il valore e cambio il disegno

const heatSlider = document.getElementById("heat-slider");
const heatValue = document.getElementById("heat-value");
const hotDot = document.getElementById("hot-dot");

function updateHeat() {
  const t = Number(heatSlider.value); // da 0 a 200

  heatValue.textContent = t + " °C";

  // Il cerchio diventa più grande e più rosso quando la temperatura sale
  hotDot.setAttribute("r", 10 + t / 5);
  hotDot.setAttribute("fill", "rgb(" + (80 + t) + ", 60, 40)");
}

heatSlider.addEventListener("input", updateHeat);
updateHeat(); // la prima volta, così il disegno parte giusto
