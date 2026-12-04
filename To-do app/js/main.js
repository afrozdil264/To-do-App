
import { getTasks } from "./api.js";

import {
    showLoading,
    showError,
    showFormError,
    clearFormError,
    renderTasks
} from "./ui.js";

let tasks = [];

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

// Load tasks from API
async function loadTasks() {

    showLoading();

    try {

        tasks = await getTasks();

        renderTasks(tasks);

    }

    catch (error) {

        showError("Something went wrong. Please try again.");

    }

}

// Add new task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {

        showFormError("Please enter a task title.");

        return;

    }

    clearFormError();

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    tasks.unshift(newTask);

    renderTasks(tasks);

    taskForm.reset();

});

// Complete and delete tasks
taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "toggle") {

        tasks = tasks.map(function(task) {

            if (task.id === id) {

                return {
                    ...task,
                    completed: !task.completed
                };

            }

            return task;

        });

    }

    if (action === "delete") {

        tasks = tasks.filter(function(task) {

            return task.id !== id;

        });

    }

    renderTasks(tasks);

});

// Start application
loadTasks();
