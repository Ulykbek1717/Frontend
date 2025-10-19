const box = document.getElementById("box");
const colorBtn = document.getElementById("colorBtn");
const fontBtn = document.getElementById("fontBtn");

colorBtn.addEventListener("click", function () {
  box.style.backgroundColor = "lightblue";
});

fontBtn.addEventListener("click", function () {
  box.style.fontSize = "24px";
});