// Task 7. Calculator
const calc = document.querySelector("#task-7 .calc");
const numA = document.getElementById("num-a");
const numB = document.getElementById("num-b");
const resultEl = document.getElementById("calc-result");

calc.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-op]");
  if (!btn) return;
  const op = btn.getAttribute("data-op");
  const a = parseFloat(numA.value);
  const b = parseFloat(numB.value);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    resultEl.textContent = "Enter both numbers";
    return;
  }

  let res;
  switch (op) {
    case "add":
      res = a + b;
      break;
    case "sub":
      res = a - b;
      break;
    case "mul":
      res = a * b;
      break;
    case "div":
      res = b === 0 ? "Cannot divide by zero" : a / b;
      break;
    default:
      res = "Unknown op";
  }
  resultEl.textContent = res;
});