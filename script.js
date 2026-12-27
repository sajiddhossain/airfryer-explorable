// PARTE 4: lo slider va da 1 a 5 
const frySlider = document.getElementById("fry-slider");
const fry = document.getElementById("fry");

frySlider.addEventListener("input", function () {
  fry.src = "img/patatina-" + frySlider.value + ".svg";
});
