/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const input = document.getElementById("input");
const converterBtn = document.getElementById("converter-btn");
const inputValue = document.querySelectorAll("#input-value");

const lengthFeetsResult = document.getElementById("length-feets-result");
const lengthMetersResult = document.getElementById("length-meters-result");

const volumeGallonsResult = document.getElementById("volume-gallons-result");
const volumeLitersResult = document.getElementById("volume-liters-result");

const massPoundsResult = document.getElementById("mass-pounds-result");
const massKilosResult = document.getElementById("mass-kilos-result");

// Conversion function
function convertUnits() {
  // Populating input values
  inputValue.forEach((el) => {
    el.textContent = input.value;
  });

  // Converting values
  const numberValue = Number(input.value);
  const oneMeterToFeet = 3.280839895;
  const oneLiterToGallon = 0.264172052;
  const oneKiloToPound = 2.20462262;

  lengthFeetsResult.textContent = (numberValue * oneMeterToFeet).toFixed(3);
  lengthMetersResult.textContent = (numberValue / oneMeterToFeet).toFixed(3);

  volumeGallonsResult.textContent = (numberValue * oneLiterToGallon).toFixed(3);
  volumeLitersResult.textContent = (numberValue / oneLiterToGallon).toFixed(3);

  massPoundsResult.textContent = (numberValue * oneKiloToPound).toFixed(3);
  massKilosResult.textContent = (numberValue / oneKiloToPound).toFixed(3);
}

converterBtn.addEventListener("click", convertUnits);
