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

// PARTE 3: due comandi separati
const friggi = document.getElementById("friggi");
const frittoLayers = document.querySelectorAll(".pentola .patatina-pentola");
const cestelloLayers = document.querySelectorAll(".patatine-cestello");
let step = 0; // 0 pallida, 1 dorata, 2 bruciata

const fan = document.querySelector(".fan");
const heaterOn = document.querySelector(".resistenza-accesa");
const power = document.getElementById("power");
let acceso = false; 

function mostraPatatine() {
  frittoLayers.forEach(function (img, i) {
    img.style.opacity = (i === step) ? 1 : 0;
  });
  cestelloLayers.forEach(function (img, i) {
    img.style.opacity = (i === step) ? 1 : 0;
  });
}

// la friggitrice: ventola e resistenza, indipendenti dalle patatine
function mostraFriggitrice() {
  fan.style.animationPlayState = acceso ? "running" : "paused";
  heaterOn.style.display = acceso ? "block" : "none";
}

// Friggi! fa avanzare la cottura delle patatine
function cucina() {
  step = (step + 1) % 3; // dopo la bruciata si ricomincia da capo
  mostraPatatine();
}

friggi.addEventListener("click", cucina);

// l'interruttore accende o spegne solo la friggitrice
power.addEventListener("click", function () {
  acceso = !acceso;
  power.textContent = acceso ? "On" : "Off";
  power.classList.toggle("acceso", acceso);
  mostraFriggitrice();
});

mostraPatatine();    
mostraFriggitrice(); 

// slider patatine molte o poche
const cestelloSlider = document.getElementById("cestello-slider");
const strati = document.querySelectorAll(".strato");

// mostra solo i primi strati, secondo lo slider
function mostraStrati() {
  const quante = Number(cestelloSlider.value);
  strati.forEach(function (img, i) {
    img.style.opacity = (i < quante) ? 1 : 0;
  });
}

cestelloSlider.addEventListener("input", mostraStrati);
mostraStrati(); 

// il pulsante fa comparire le frecce dell'aria
const soffia = document.getElementById("soffia");
const ariaBox = document.querySelector(".aria-box");
soffia.addEventListener("click", function () {
  ariaBox.classList.toggle("soffia");
});

// quiz - una domanda alla volta
const domande = document.querySelectorAll(".domanda");
const quizAvanti = document.getElementById("quiz-avanti");
let domandaAttuale = 0;

domande.forEach(function (box) {
  const esito = box.querySelector(".esito");
  box.querySelectorAll(".risposta").forEach(function (bottone) {
    bottone.addEventListener("click", function () {
      const giusta = bottone.dataset.giusta === "true";
      bottone.classList.toggle("giusta", giusta);
      bottone.classList.toggle("sbagliata", !giusta);
      esito.textContent = bottone.dataset.esito;
      esito.hidden = false;
      quizAvanti.hidden = false;
    });
  });
});

quizAvanti.addEventListener("click", function () {
  domande[domandaAttuale].classList.remove("attiva");
  domandaAttuale++;
  if (domandaAttuale < domande.length) {
    domande[domandaAttuale].classList.add("attiva");
    quizAvanti.hidden = true;
  } else {
    quizAvanti.hidden = true;   // il pulsante sparisce
  }
});

// indovinello sulla base di temperatura e tempo
const nomiStati = ["frozen", "pale", "crispy", "overdone", "charred"];
const indovinaSlider = document.getElementById("indovina-slider");
const indovinaPatatina = document.getElementById("indovina-patatina");
const indovinaNome = document.getElementById("indovina-nome");
const indovinaTempVal = document.getElementById("indovina-temp-val");
const indovinaMinVal = document.getElementById("indovina-min-val");
const indovinaDone = document.getElementById("indovina-controlla");
const indovinaEsito = document.getElementById("indovina-esito");
const indovinaVero = document.getElementById("indovina-vero");
const indovinaPunti = document.getElementById("indovina-punti");

let statoGiusto = 1;
let giaRisposto = false;
let punti = 0;
let tentativi = 0;

function statoVero(temp, min) {
  const calore = (temp - 160) / 40;
  const tempo = (min - 5) / 15;
  const totale = (calore + tempo) / 2;
  if (totale < 0.2) return 1;
  if (totale < 0.4) return 2;
  if (totale < 0.6) return 3;
  if (totale < 0.8) return 4;
  return 5;
}

// sistema di loop indovinello
function nuovaCottura() {
  const temp = 160 + Math.floor(Math.random() * 5) * 10;
  const min = 5 + Math.floor(Math.random() * 4) * 5;  
  indovinaTempVal.textContent = temp;
  indovinaMinVal.textContent = min;
  statoGiusto = statoVero(temp, min);
  indovinaSlider.value = 1;
  indovinaPatatina.src = "img/patatina-1.svg";
  indovinaNome.textContent = nomiStati[0];
  indovinaEsito.hidden = true;
  indovinaVero.hidden = true;
  indovinaDone.textContent = "Done";
  giaRisposto = false;
}

indovinaSlider.addEventListener("input", function () {
  const v = Number(indovinaSlider.value);
  indovinaPatatina.src = "img/patatina-" + v + ".svg";
  indovinaNome.textContent = nomiStati[v - 1];
});

indovinaDone.addEventListener("click", function () {
  if (giaRisposto) {     
    nuovaCottura();
    return;
  }
  const scelto = Number(indovinaSlider.value);
  tentativi++;
  if (scelto === statoGiusto) punti++;
  indovinaEsito.textContent = (scelto === statoGiusto) ? "Spot on, that’s the exact cook." : "Nah, not quite. slide again and try";
  indovinaEsito.hidden = false;
  indovinaVero.textContent = nomiStati[statoGiusto - 1];
  indovinaVero.hidden = false;
  indovinaPunti.textContent = punti + " / " + tentativi;
  indovinaDone.textContent = "Next";
  giaRisposto = true;
});

nuovaCottura();

// stop al momento giusto 
const nomi = ["frozen", "pale", "crispy", "overdone", "charred"];
const $ = (id) => document.getElementById(id);
const pulsante = $("stop-pulsante");
let giro = 0, totale = 0, record = 0, stadio = 1, obiettivo = 1;
let inizio = 0, cambio = -1, timer = null, inCorso = false, finito = false;

function mostra(s) {
  stadio = s;
  $("stop-patatina").src = "img/patatina-" + s + ".svg";
  $("stop-nome").textContent = nomi[s - 1];
}

function nuovoGiro() {
  giro++;
  obiettivo = 1 + Math.floor(Math.random() * 5);
  $("stop-obiettivo").textContent = nomi[obiettivo - 1];
  mostra(1 + Math.floor(Math.random() * 5));
  $("stop-giro").textContent = giro;
  $("stop-punti").textContent = totale;
  $("stop-esito").hidden = true;
  pulsante.textContent = "Start";
}

function ferma() {
  clearInterval(timer);
  inCorso = false;
  const d = Math.abs(stadio - obiettivo);
  const pts = [3, 1, -1][d] ?? -2;    
  totale += pts;
  record = Math.max(record, totale);
  $("stop-punti").textContent = totale;
  $("stop-esito").textContent = (pts > 0 ? "+" : "") + pts + (giro === 10 ? " · total " + totale + " · best " + record : "");
  $("stop-esito").hidden = false;
  finito = giro === 10;                    
  pulsante.textContent = finito ? "Start" : "Next";
}

function tick() {
  const passo = Math.floor((Date.now() - inizio) / Math.max(300, 1000 - (giro - 1) * 80));  // più veloce a ogni giro
  if (passo === cambio) return;
  cambio = passo;
  if (passo >= 8) return ferma();    
  mostra(1 + Math.floor(Math.random() * 5));
}

pulsante.addEventListener("click", function () {
  if (!inCorso && finito) {      
    finito = false; giro = 0; totale = 0;
    nuovoGiro();
  } else if (!inCorso && pulsante.textContent === "Start") {
    inCorso = true;
    inizio = Date.now();
    cambio = -1;
    pulsante.textContent = "Stop";
    timer = setInterval(tick, 50);
  } else if (inCorso) {
    ferma();
  } else {
    nuovoGiro();
  }
});

nuovoGiro();
