const box = document.getElementById("colorBox");

box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "tomato";
});

box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "lightblue";
});