
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const statusMessage = document.getElementById("statusMessage");
const formMessage = document.getElementById("formMessage");

// Show loading message
export function showLoading() {

    statusMessage.textContent = "Loading tasks...";

    taskList.innerHTML = "";

}

// Show error message
export function showError(message) {

    statusMessage.textContent = message;

}

// Show form error
export function showFormError(message) {

    formMessage.textContent = message;

}

// Clear form error
export function clearFormError() {

    formMessage.textContent = "";

}

// Display all tasks
export function renderTasks(tasks) {

    taskList.innerHTML = "";

    statusMessage.textContent = "";

    let completed = 0;

    tasks.forEach(function(task) {

        if (task.completed) {
            completed++;
        }

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const title = document.createElement("span");

        title.className = "task-title";
        title.textContent = task.title;

        const actions = document.createElement("div");

        actions.className = "task-actions";

        const toggleButton = document.createElement("button");

        toggleButton.className = "toggle-button";

        toggleButton.textContent =
            task.completed ? "Undo" : "Complete";

        toggleButton.dataset.action = "toggle";
        toggleButton.dataset.id = task.id;

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "Delete";

        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        actions.appendChild(toggleButton);
        actions.appendChild(deleteButton);

        li.appendChild(title);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

    taskCount.textContent =
        completed + " of " + tasks.length + " completed";

    if (tasks.length === 0) {

        const li = document.createElement("li");

        li.className = "empty-message";

        li.textContent = "No tasks available. Add a new task!";

        taskList.appendChild(li);

    }

}
