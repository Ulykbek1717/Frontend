// Task 1. Variables & Operators
document.getElementById("run-variables").addEventListener("click", () => {
  const str = "JavaScript"; 
  const num = 42;            
  const bool = true;         

  console.log("Task 1: Variables & Operators");
  console.log("String:", str);
  console.log("Number:", num);
  console.log("Boolean:", bool);

  const a = 5;
  const b = 2;
  console.log("a + b =", a + b);
  console.log("a - b =", a - b);
  console.log("a * b =", a * b);
  console.log("a / b =", a / b);
  console.log("a % b =", a % b);
  console.log("a ** b =", a ** b);

  const firstName = "Ulykbek";
  const lastName = "Dovutbekov";
  const fullName = firstName + " " + lastName;
  console.log( fullName);
});