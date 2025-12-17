console.log("Student Task Tracker loaded");
// Get references to HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Array to store tasks
let tasks = [];

// Add task when button clicked
addTaskBtn.addEventListener("click", addTask);

// Also add task when Enter key is pressed
taskInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    // Create a task object
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    renderTasks();
    taskInput.value = "";
}
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = "task-text";
        if (task.completed) {
            span.classList.add("completed");
        }

        const btnContainer = document.createElement("div");
        btnContainer.className = "task-buttons";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";
        completeBtn.className = "complete-btn";
        completeBtn.onclick = () => toggleTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteTask(task.id);

        btnContainer.appendChild(completeBtn);
        btnContainer.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(btnContainer);

        taskList.appendChild(li);
    });

    // stats
    const stats = document.getElementById("stats");
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    stats.textContent = `Total: ${total} | Completed: ${completed}`;
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }
        return task;
    });
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}
// Load tasks from localStorage on start
window.onload = function() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
        renderTasks();
    }
};
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    renderTasks();
    saveTasks(); // <-- add this
    taskInput.value = "";
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }
        return task;
    });
    renderTasks();
    saveTasks(); // <-- add this
}

//Take the task ID

// Loop through all tasks

// Find the matching task

// Flip its completed status

// Keep other tasks unchanged

// Update the screen

// Save changes permanently

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
    saveTasks(); // <-- add this
}
// Receive task ID

// Loop through all tasks

// Remove the matching task

// Update the screen

// Save changes permanently

