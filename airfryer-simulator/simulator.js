// Le parentesi graffe che racchiudono tutto il file tengono questi nomi
// separati da quelli usati negli altri file JavaScript del sito.
{
  // ---------- 1. I CIBI ----------
  // Ogni cibo ha le sue impostazioni ideali.
  // Per aggiungerne uno, copia un blocco { ... }, e cambia i valori.
  const foods = [
    {
      title: "Crispy fries",
      text: "Very hot, very fast air dries the surface quickly, so it turns golden and crunchy.",
      image: "images/fries.svg",
      temperature: 200, time: 18, speed: 5
    },
    {
      title: "Juicy chicken",
      text: "Chicken is thick: it needs more time for the heat to travel to the center.",
      image: "images/chicken.svg",
      temperature: 180, time: 25, speed: 4
    },
    {
      title: "Tender salmon",
      text: "Fish is delicate and cooks quickly: a short time keeps it moist.",
      image: "images/salmon.svg",
      temperature: 180, time: 9, speed: 3
    },
    {
      title: "Roasted vegetables",
      text: "Medium heat and good airflow remove moisture and brown the edges.",
      image: "images/vegetables.svg",
      temperature: 165, time: 14, speed: 4
    },
    {
      title: "Soft muffin",
      text: "Gentle heat and slow air let the inside rise before the crust sets.",
      image: "images/muffin.svg",
      temperature: 150, time: 16, speed: 2
    }
  ];

  // ---------- 2. QUANDO QUALCOSA VA STORTO ----------
  const raw = {
    title: "Still raw!",
    text: "Not enough heat or time: the surface is still wet, so it cannot brown.",
    image: "images/raw.svg"
  };

  const burnt = {
    title: "Burnt!",
    text: "Too much heat for too long: browning went too far.",
    image: "images/burnt.svg"
  };

  const soggy = {
    title: "Soggy...",
    text: "The air is too slow: vapor stays around the food and the surface stays soft.",
    image: "images/soggy.svg"
  };

  // ---------- 3. GLI ELEMENTI DELLA PAGINA ----------
  // Li cerchiamo tramite l'id scritto nell'HTML.
  const temperatureSlider = document.getElementById("airfryer-temperature");
  const timeSlider = document.getElementById("airfryer-time");
  const speedSlider = document.getElementById("airfryer-speed");
  const fanImage = document.getElementById("airfryer-fan");
  const foodImage = document.getElementById("airfryer-food");

  // ---------- 4. SCEGLIERE IL RISULTATO ----------
  // Le regole si leggono dall'alto: vince la prima che è vera.
  const chooseResult = (temperature, time, speed) => {
    if (temperature < 120 || time < 6) return raw;

    // Calore totale: più è caldo e più tempo passa, più il numero cresce.
    if ((temperature - 100) * time > 2400) return burnt;

    if (speed === 1) return soggy;

    return findClosestFood(temperature, time, speed);
  };

  // Trova il cibo con le impostazioni ideali più vicine a quelle scelte.
  const findClosestFood = (temperature, time, speed) => {
    let closestFood = foods[0];
    let smallestDistance = Infinity;

    for (const food of foods) {
      // Math.abs toglie il segno meno: conta solo quanto siamo lontani.
      // Dividiamo per l'ampiezza di ogni slider (120 gradi, 39 minuti,
      // 4 velocità), così i tre slider hanno la stessa importanza.
      const distance =
        Math.abs(temperature - food.temperature) / 120 +
        Math.abs(time - food.time) / 39 +
        Math.abs(speed - food.speed) / 4;

      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestFood = food;
      }
    }

    return closestFood;
  };

  // ---------- 5. AGGIORNARE LA PAGINA ----------
  const update = () => {
    // Gli slider danno un testo ("200"): Number lo trasforma in numero (200).
    const temperature = Number(temperatureSlider.value);
    const time = Number(timeSlider.value);
    const speed = Number(speedSlider.value);

    // Scrive i valori accanto agli slider
    document.getElementById("airfryer-temperature-value").textContent = temperature;
    document.getElementById("airfryer-time-value").textContent = time;
    document.getElementById("airfryer-speed-value").textContent = speed;

    // Durata di un giro: velocità 1 = 2 secondi, velocità 5 = 0.4 secondi
    fanImage.style.animationDuration = 2 / speed + "s";

    // Mostra il risultato
    const result = chooseResult(temperature, time, speed);
    document.getElementById("airfryer-title").textContent = result.title;
    document.getElementById("airfryer-text").textContent = result.text;
    foodImage.src = result.image;
    foodImage.alt = result.title;
  };

  // ---------- 6. AVVIO ----------
  // Ogni volta che uno slider si muove, aggiorna la pagina.
  temperatureSlider.addEventListener("input", update);
  timeSlider.addEventListener("input", update);
  speedSlider.addEventListener("input", update);

  // Aggiorna una volta anche all'apertura della pagina.
  update();
}
