const list = document.getElementById("myList");
const addBtn = document.getElementById("addItem");
const removeBtn = document.getElementById("removeItem");

addBtn.addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = `Item ${list.children.length + 1}`;
  list.appendChild(newItem);
});

removeBtn.addEventListener("click", () => {
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
});