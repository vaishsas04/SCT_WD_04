document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form');
  const taskInput = document.getElementById('task');
  const taskDate = document.getElementById('date');
  const taskList = document.getElementById('task-list');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  };

  const renderTasks = () => {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = 'task' + (task.completed ? ' completed' : '');
      li.innerHTML = `
        <div>
          <strong>${task.text}</strong><br>
          <small>${task.date}</small>
        </div>
        <div class="buttons">
          <button onclick="toggleComplete(${index})">COMPLETED</button>
          <button onclick="editTask(${index})">EDIT</button>
          <button onclick="deleteTask(${index})">DELETE</button>
        </div>
      `;
      taskList.appendChild(li);
    });
  };

  window.toggleComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  };

  window.editTask = (index) => {
    const newText = prompt("Edit task", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
      tasks[index].text = newText;
      saveTasks();
      renderTasks();
    }
  };

  window.deleteTask = (index) => {
    if (confirm("Delete this task?")) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    const date = taskDate.value;
    if (text && date) {
      tasks.push({ text, date, completed: false });
      saveTasks();
      renderTasks();
      form.reset();
    }
  });

  renderTasks();
});
