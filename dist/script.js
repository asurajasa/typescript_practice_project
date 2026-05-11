"use strict";
var PageColor;
(function (PageColor) {
    PageColor["Blue"] = "lightblue";
    PageColor["Green"] = "lightgreen";
    PageColor["Pink"] = "lightpink";
})(PageColor || (PageColor = {}));
const defaultName = "Аліна";
const defaultAge = 22;
function createGreeting(userName, userAge, hobby, experienceYears) {
    let experienceMessage;
    if (experienceYears > 5) {
        experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (experienceYears >= 1 && experienceYears <= 5) {
        experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        experienceMessage = "Все попереду! Починати нове хобі — це цікаво.";
    }
    return `Привіт, ${userName}! Тобі ${userAge} роки. Твоє хобі — ${hobby}. ${experienceMessage}`;
}
function getInputElement(id) {
    return document.getElementById(id);
}
function getSelectElement(id) {
    return document.getElementById(id);
}
function renderColorsList() {
    let listHtml = "<ul>";
    for (const color of Object.values(PageColor)) {
        listHtml += `<li>${color}</li>`;
    }
    listHtml += "</ul>";
    return listHtml;
}
const nameInput = getInputElement("nameInput");
const ageInput = getInputElement("ageInput");
const hobbyInput = getInputElement("hobbyInput");
const experienceInput = getInputElement("experienceInput");
const colorSelect = getSelectElement("colorSelect");
const startButton = document.getElementById("startButton");
const resultDiv = document.getElementById("result");
nameInput.value = defaultName;
ageInput.value = String(defaultAge);
startButton.addEventListener("click", () => {
    const userName = nameInput.value.trim() || defaultName;
    const userAge = Number(ageInput.value) || defaultAge;
    const hobby = hobbyInput.value.trim() || "нове хобі";
    const experienceYears = Number(experienceInput.value);
    const selectedColor = colorSelect.value;
    document.body.style.backgroundColor = selectedColor;
    const greeting = createGreeting(userName, userAge, hobby, experienceYears);
    const colorsList = renderColorsList();
    resultDiv.innerHTML = `
    <p>${greeting}</p>
    <h3>Значення Enum PageColor:</h3>
    ${colorsList}
  `;
});
