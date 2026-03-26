// Task management with localStorage and delete functionality

const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const dueDateInput = document.getElementById("dueDateInput");
const taskList = document.getElementById("taskList");
const signOutBtn = document.getElementById("signOutBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add task to the list
addTaskBtn.addEventListener("click", () => {
    const taskName = taskInput.value.trim();
    const priority = priorityInput.value.trim();
    const dueDate = dueDateInput.value;

    if (taskName && priority && dueDate) {
        const newTask = { name: taskName, priority, dueDate, completed: false };
        tasks.push(newTask);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
        clearFields();
    }
});

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';  // Clear existing tasks

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.classList.toggle("completed", task.completed);
        li.dataset.index = index;

        // Create task text and delete button
        li.innerHTML = `
            <span class="task-name" onclick="toggleTaskCompletion(${index})">${task.name} - Priority: ${task.priority} - Due: ${task.dueDate}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;
        
        taskList.appendChild(li);
    });
}

// Toggle task completion
function toggleTaskCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);  // Remove task from the array
    localStorage.setItem("tasks", JSON.stringify(tasks));  // Save updated tasks to localStorage
    renderTasks();  // Re-render the task list
}

// Clear input fields after adding task
function clearFields() {
    taskInput.value = '';
    priorityInput.value = '';
    dueDateInput.value = '';
}

// Sign out functionality
signOutBtn.addEventListener("click", () => {
    window.location.href = "index.html"; // Go back to the sign-up/sign-in page
});

// Render tasks when page loads
renderTasks();