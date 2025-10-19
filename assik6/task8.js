const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];
let nextId = 1;

function render() {
  taskList.innerHTML = "";
  tasks.forEach((t) => {
    const li = document.createElement("li");
    li.className = "item";

    const left = document.createElement("div");
    left.className = "label";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.addEventListener("change", () => toggleDone(t.id));

    const span = document.createElement("span");
    span.textContent = t.text;
    span.className = t.done ? "done" : "";

    left.append(cb, span);

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "del";
    del.addEventListener("click", () => removeTask(t.id));

    li.append(left, del);
    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: nextId++, text, done: false });
  taskInput.value = "";
  render();
}

function toggleDone(id) {
  const t = tasks.find((x) => x.id === id);
  if (t) t.done = !t.done;
  render();
}

function removeTask(id) {
  tasks = tasks.filter((x) => x.id !== id);
  render();
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") addTask();
});

render();
