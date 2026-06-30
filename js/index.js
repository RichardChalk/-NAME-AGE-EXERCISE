const nameInput = document.querySelector("#nameInput");
const ageInput = document.querySelector("#ageInput");
const checkButton = document.querySelector("#checkButton");
const result = document.querySelector("#result");

checkButton.addEventListener("click", () => {
  const name = nameInput.value;
  const age = Number(ageInput.value);

  if (name === "") {
    result.textContent = "Fel: Du måste skriva ett namn.";
  } else if (/\d/.test(name)) {
    result.textContent = "Fel: Namnet får inte innehålla siffror.";
  } else if (Number.isNaN(age)) {
    result.textContent = "Fel: Ålder måste vara ett nummer.";
  } else if (age <= 0 || age > 120) {
    result.textContent = "Fel: Åldern måste vara mellan 1 och 120.";
  } else {
    result.textContent = `Korrekt! Namn: ${name}, ålder: ${age}.`;
  }
});
