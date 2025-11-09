const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const themeToggle = document.getElementById("themeToggle");
const filters = document.querySelectorAll(".filter");
const progressFill = document.querySelector(".progress-fill");
const progressText = document.getElementById("progressText");

let currentFilter = "all";

window.onload = function () {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) => addTask(task.text, task.completed));
  updateProgress();
};

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task!");
  addTask(taskText);
  saveTasks();
  updateProgress();
  taskInput.value = "";
});

function addTask(text, completed = false) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add("task-text");

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.value = text;
  editInput.className = "edit-input";
  editInput.style.display = "none";

  const btnDiv = document.createElement("div");
  btnDiv.className = "task-buttons";

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.className = "editBtn";

  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑️";
  delBtn.className = "deleteBtn";

  btnDiv.appendChild(editBtn);
  btnDiv.appendChild(delBtn);
  li.appendChild(span);
  li.appendChild(editInput);
  li.appendChild(btnDiv);

  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
    updateProgress();
  });

  delBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
    updateProgress();
  });

  editBtn.addEventListener("click", () => {
    if (editInput.style.display === "none") {
      span.style.display = "none";
      editInput.style.display = "inline";
      editInput.focus();
      editBtn.textContent = "💾";
    } else {
      const newText = editInput.value.trim();
      if (newText) {
        span.textContent = newText;
        editInput.style.display = "none";
        span.style.display = "inline";
        editBtn.textContent = "✏️";
        saveTasks();
      }
    }
  });

  taskList.appendChild(li);
  applyFilter();
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    const text = li.querySelector(".task-text").textContent;
    const completed = li.classList.contains("completed");
    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    applyFilter();
  });
});

function applyFilter() {
  const tasks = document.querySelectorAll("#taskList li");
  tasks.forEach((li) => {
    switch (currentFilter) {
      case "all":
        li.style.display = "flex";
        break;
      case "completed":
        li.style.display = li.classList.contains("completed") ? "flex" : "none";
        break;
      case "pending":
        li.style.display = !li.classList.contains("completed")
          ? "flex"
          : "none";
        break;
    }
  });
  updateProgress();
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

function updateProgress() {
  const tasks = document.querySelectorAll("#taskList li");
  const completedTasks = document.querySelectorAll("#taskList li.completed");
  const total = tasks.length;
  const completed = completedTasks.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  progressFill.style.width = percent + "%";
  progressText.textContent = `${percent}% Completed`;
}
