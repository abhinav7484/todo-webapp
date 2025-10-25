// Load tasks from Local Storage or initialize an empty array
let tasks = JSON.parse(localStorage.getItem('detailedTasks')) || [];

// Function to save tasks to Local Storage
const saveTasks = () => {
    localStorage.setItem('detailedTasks', JSON.stringify(tasks));
};

// Function to render the tasks into the list
const renderTasks = () => {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = ''; // Clear existing tasks

    tasks.forEach(task => {
        const listItem = document.createElement('li');
        listItem.className = 'task-item';
        listItem.setAttribute('data-id', task.id);

        listItem.innerHTML = `
            <span class="task-text">${task.title}</span>
            <span class="task-description">${task.description}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">X</button>
        `;
        taskList.appendChild(listItem);
    });
};

// Add Task functionality
const addTask = () => {
    const titleInput = document.getElementById('task-title');
    const descriptionInput = document.getElementById('task-description');

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    // Basic validation matching the image's "Please fill out this field."
    if (title === '') {
        titleInput.reportValidity(); // Triggers browser's native validation UI
        return;
    }
    if (description === '') {
        descriptionInput.reportValidity(); // Triggers browser's native validation UI
        return;
    }

    const newTask = {
        id: Date.now(), // Unique ID based on timestamp
        title: title,
        description: description,
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    // Clear form fields
    titleInput.value = '';
    descriptionInput.value = '';
};

// Delete Task functionality
const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
};

// Initial render when the page loads
document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});