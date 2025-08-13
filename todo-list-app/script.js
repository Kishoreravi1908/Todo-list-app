// Load tasks from localStorage on page load
window.onload = function() {
    loadTasks();
};

document.getElementById("addTaskBtn").addEventListener("click", addTask);
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const task = {
        text: taskText,
        completed: false,
        time: new Date().toLocaleString()
    };

    saveTask(task);
    taskInput.value = "";
    renderTask(task);
}

function renderTask(task) {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
        <div>
            <strong>${task.text}</strong>
            <div class="timestamp">${task.time}</div>
        </div>
        <div>
            <input type="checkbox" ${task.completed ? "checked" : ""}>
            <button class="delete-btn">❌</button>
        </div>
    `;

    // Toggle complete
    li.querySelector("input").addEventListener("change", function() {
        task.completed = this.checked;
        updateTask(task);
        li.classList.toggle("completed");
    });

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", function() {
        li.remove();
        deleteTask(task);
    });

    document.getElementById("taskList").appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTask(updatedTask) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.map(task => task.text === updatedTask.text ? updatedTask : task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTask(taskToDelete) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task.text !== taskToDelete.text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => renderTask(task));
}
