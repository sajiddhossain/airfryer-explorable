// PARTE 4: lo slider va da 1 a 5 e mostra patatina-1 ... patatina-5
const frySlider = document.getElementById("fry-slider");
const fry = document.getElementById("fry");
const face = document.getElementById("face");
const name = document.getElementById("fry-name");
const mercury = document.getElementById("mercury");
const names = ["frozen", "pale", "crispy", "overdone", "charred"];

frySlider.addEventListener("input", function () {
  const v = Number(frySlider.value);
  fry.src = "img/patatina-" + v + ".svg";
  name.textContent = names[v - 1];

  // il termometro sale: da 90 (in basso) a 14 (in alto)
  mercury.setAttribute("y1", 90 - (v - 1) * 19);

  // la faccina cambia con la cottura: 1 fredda, 2-3 contenta, 4-5 bruciata
  if (v === 1) {
    face.src = "img/Group 1.svg";
  } else if (v <= 3) {
    face.src = "img/Group 2.svg";
  } else {
    face.src = "img/Group 3.svg";
  }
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
