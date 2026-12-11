const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const emptyMsg = document.getElementById("emptyMsg");
const remainingCount = document.getElementById("remainingCount");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((item) => !item.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((item) => item.completed);
  }
  return tasks;
}

function updateStats() {
  const activeCount = tasks.filter((item) => !item.completed).length;
  remainingCount.textContent = "المهام المتبقية : " + activeCount;
}

function renderTasks() {
  todoList.innerHTML = "";
  const visibleTasks = getFilteredTasks();

  if (visibleTasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  visibleTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "todo-item completed" : "todo-item";

    const leftDiv = document.createElement("div");
    leftDiv.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-item-btn";
    delBtn.textContent = "حذف";
    delBtn.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);
    li.appendChild(leftDiv);
    li.appendChild(delBtn);
    todoList.appendChild(li);
  });

  updateStats();
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    return;
  }

  tasks.push({
    id: Date.now(),
    text: text,
    completed: false,
  });

  taskInput.value = "";
  taskInput.focus();
  renderTasks();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((item) => !item.completed);
  renderTasks();
});

renderTasks();