// Task 2. Changing Content
document
  .getElementById("change-text-btn")
  .addEventListener("click", () => {
    const paragraph = document.getElementById("content-paragraph");
    paragraph.textContent = "The paragraph text has been changed!";
  });
