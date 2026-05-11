enum PageColor {
  Blue = "lightblue",
  Green = "lightgreen",
  Pink = "lightpink"
}

const defaultName: string = "Аліна";
const defaultAge: number = 22;

function createGreeting(
  userName: string,
  userAge: number,
  hobby: string,
  experienceYears: number
): string {
  let experienceMessage: string;

  if (experienceYears > 5) {
    experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
  } else if (experienceYears >= 1 && experienceYears <= 5) {
    experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
  } else {
    experienceMessage = "Все попереду! Починати нове хобі — це цікаво.";
  }

  return `Привіт, ${userName}! Тобі ${userAge} роки. Твоє хобі — ${hobby}. ${experienceMessage}`;
}

function getInputElement(id: string): HTMLInputElement {
  return document.getElementById(id) as HTMLInputElement;
}

function getSelectElement(id: string): HTMLSelectElement {
  return document.getElementById(id) as HTMLSelectElement;
}

function renderColorsList(): string {
  let listHtml: string = "<ul>";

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
const startButton = document.getElementById("startButton") as HTMLButtonElement;
const resultDiv = document.getElementById("result") as HTMLDivElement;

nameInput.value = defaultName;
ageInput.value = String(defaultAge);

startButton.addEventListener("click", () => {
  const userName: string = nameInput.value.trim() || defaultName;
  const userAge: number = Number(ageInput.value) || defaultAge;
  const hobby: string = hobbyInput.value.trim() || "нове хобі";
  const experienceYears: number = Number(experienceInput.value);
  const selectedColor: PageColor = colorSelect.value as PageColor;

  document.body.style.backgroundColor = selectedColor;

  const greeting: string = createGreeting(userName, userAge, hobby, experienceYears);
  const colorsList: string = renderColorsList();

  resultDiv.innerHTML = `
    <p>${greeting}</p>
    <h3>Значення Enum PageColor:</h3>
    ${colorsList}
  `;
});
