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

// PARTE 3: il pulsante Friggi cambia la patatina nella pentola
const friggi = document.getElementById("friggi");
const frittoLayers = document.querySelectorAll(".pentola .patatina-pentola");
let step = 0; // 0 pallida, 1 dorata, 2 bruciata
const cestelloLayers = document.querySelectorAll(".patatine-cestello");

const fan = document.querySelector(".fan");
const heaterOn = document.querySelector(".resistenza-accesa");
heaterOn.style.display = "none"; // all'inizio la resistenza è spenta

friggi.addEventListener("click", function () {
  step = (step + 1) % 3; // dopo la bruciata si ricomincia da capo
  frittoLayers.forEach(function (img, i) {
    img.style.opacity = (i === step) ? 1 : 0;
  });
  cestelloLayers.forEach(function (img, i) {
    img.style.opacity = (i === step) ? 1 : 0;
  });

  fan.style.animationDuration = ["1s", "0.6s", "0.35s"][step];
  heaterOn.style.display = (step === 0) ? "none" : "block";
});
