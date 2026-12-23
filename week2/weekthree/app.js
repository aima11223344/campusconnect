const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const error = document.getElementById("error");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = input.value.trim();

    if (taskText === "") {
        error.textContent = "Please enter a task.";
        return;
    }

    error.textContent = "";

    const li = document.createElement("li");

const taskName = document.createElement("span");
taskName.textContent = taskText;

const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
const completeButton = document.createElement("button");
completeButton.textContent = "Complete";

completeButton.addEventListener("click", function() {
    taskName.style.textDecoration =
        taskName.style.textDecoration === "line-through"
            ? "none"
            : "line-through";
});

deleteButton.addEventListener("click", function() {
    li.remove();
});

li.appendChild(taskName);
li.appendChild(completeButton);
li.appendChild(deleteButton);

taskList.appendChild(li);

    input.value = "";
});