const form = document.getElementById("converter-form");
const kmInput = document.getElementById("kilometers");
const result = document.getElementById("result");

form.addEventListener("submit", e => {
  e.preventDefault();

  const km = parseFloat(kmInput.value);

  if (isNaN(km) || km < 0) {
    result.textContent = "Please enter a valid number!";
    result.style.color = "red";
    return;
  }

  const miles = km * 0.621371;
  result.style.color = "#333";
  result.textContent = `${km} km = ${miles.toFixed(2)} miles`;
});
