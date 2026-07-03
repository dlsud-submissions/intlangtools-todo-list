const tasks = [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  tasks.push({
    text: taskText,
    completed: false,
  });

  taskInput.value = "";

  displayTasks();
}

function displayTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `<li class="empty-message">
            No tasks yet.
        </li>`;

    return;
  }

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    li.className = "task";

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
            <div class="task-left">
                <span>${task.text}</span>
            </div>

            <div class="actions">

                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>
        `;

    const buttons = li.querySelectorAll("button");

    buttons[0].addEventListener("click", function () {
      tasks[index].completed = !tasks[index].completed;
      displayTasks();
    });

    buttons[1].addEventListener("click", function () {
      tasks.splice(index, 1);
      displayTasks();
    });

    taskList.appendChild(li);
  });
}

displayTasks();
