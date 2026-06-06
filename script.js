// State Management: Load tasks from localStorage or start empty
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.filter-btn');

// Save to localStorage helper
function saveToStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Render the application based on state and filters
function renderTodos() {
  todoList.innerHTML = '';

  // Filter logic
  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Create elements dynamically
  filteredTodos.forEach(todo => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';
    li.dataset.id = todo.id;

    li.innerHTML = `
      <span class="task-text">${todo.text}</span>
      <button class="delete-btn">Delete</button>
    `;

    todoList.appendChild(li);
  });
}

// Create Event: Add Todo
todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = todoInput.value.trim();
  
  if (taskText) {
    const newTodo = {
      id: Date.now().toString(),
      text: taskText,
      completed: false
    };
    todos.push(newTodo);
    saveToStorage();
    renderTodos();
    todoInput.value = '';
  }
});

// Event Delegation (Update and Delete handling)
todoList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = li.dataset.id;

  // Delete Action
  if (e.target.classList.contains('delete-btn')) {
    todos = todos.filter(todo => todo.id !== id);
  } 
  // Update Action (Toggle Completed)
  else if (e.target.classList.contains('task-text')) {
    const todo = todos.find(todo => todo.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  saveToStorage();
  renderTodos();
});

// Filter Handlers
filterButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterButtons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    
    if (e.target.id === 'filter-all') currentFilter = 'all';
    if (e.target.id === 'filter-active') currentFilter = 'active';
    if (e.target.id === 'filter-completed') currentFilter = 'completed';
    
    renderTodos();
  });
});

// Initial Render
renderTodos();
