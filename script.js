// 1–4. Variabler från Uppgift 4
const divStyleCheckbox = document.getElementById("divStyle");
const textFields = document.getElementsByClassName("textfield");
const updateButton = document.querySelector("#actionButton");
const outputDiv = document.querySelector("div#targetDiv");

// Funktion från Uppgift 5
function handleTextFieldChange(e) {
  console.log(e.target);

  const fieldId = e.target.id;

  if (fieldId === "content") {
    outputDiv.innerHTML = e.target.value;
  }
}

// Eventlyssnare från Uppgift 6 
divStyleCheckbox.addEventListener("change", function () {
  const colorValue = textFields[0].value;
  outputDiv.style.backgroundColor = colorValue;
});

for (let i = 0; i < textFields.length; i++) {
  textFields[i].addEventListener("change", handleTextFieldChange);
}

updateButton.addEventListener("click", function () {
  outputDiv.remove();
  console.log("Div removed");
});