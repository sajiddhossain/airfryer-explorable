// PARTE 4: lo slider va da 1 a 5 
const frySlider = document.getElementById("fry-slider");
const fry = document.getElementById("fry");

frySlider.addEventListener("input", function () {
  fry.src = "img/patatina-" + frySlider.value + ".svg";
});

// PARTE 3: clicchi un pezzo della friggitrice e compare la sua descrizione
function show(id) {
  // 1. nascondo tutte le descrizioni
  document.querySelectorAll(".info").forEach(function (box) {
    box.hidden = true;
  });
  // 2. mostro solo quella del pezzo cliccato
  document.getElementById(id).hidden = false;
}
