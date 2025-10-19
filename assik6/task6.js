const input = document.getElementById("textInput");
const display = document.getElementById("display");

input.addEventListener("keyup", () => {
  display.textContent = input.value;
});