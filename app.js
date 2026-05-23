// ── State ──────────────────────────────────────────────────────
// All todos are stored here as an array of objects
let todos = [];
let currentFilter = 'all';

// Each todo looks like:
// { id: 123, text: "Buy milk", done: false }

// ── Load from localStorage ──────────────────────────────────────
// localStorage saves data in the browser so todos survive a page refresh
function loadTodos() {
  const saved = localStorage.getItem('todos');
  if (saved) {
    todos = JSON.parse(saved);
  }
}

// ── Save to localStorage ────────────────────────────────────────
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// ── Add a new todo ──────────────────────────────────────────────
function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input.value.trim();

  // Don't add empty todos
  if (!text) {
    input.focus();
    return;
  }

  // Create a new todo object with a unique id
  const newTodo = {
    id: Date.now(),   // use timestamp as unique id
    text: text,
    done: false
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();

  // Clear the input and focus it for the next entry
  input.value = '';
  input.focus();
}

// ── Toggle done/undone ──────────────────────────────────────────
function toggleTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, done: !todo.done }; // flip the done flag
    }
    return todo;
  });
  saveTodos();
  renderTodos();
}

// ── Delete a todo ───────────────────────────────────────────────
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id); // remove by id
  saveTodos();
  renderTodos();
}

// ── Clear all completed todos ───────────────────────────────────
function clearDone() {
  todos = todos.filter(todo => !todo.done);
  saveTodos();
  renderTodos();
}

// ── Change filter ───────────────────────────────────────────────
function setFilter(filter, btn) {
  currentFilter = filter;

  // Update active button highlight
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  renderTodos();
}

// ── Render todos to the page ─────────────────────────────────────
// This function rebuilds the list every time something changes
function renderTodos() {
  const list = document.getElementById('todo-list');

  // Filter todos based on current filter
  const filtered = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.done;
    if (currentFilter === 'done')   return todo.done;
    return true; // 'all' — show everything
  });

  // If nothing to show, display empty state
  if (filtered.length === 0) {
    list.innerHTML = '<li class="empty">Nothing here yet 👀</li>';
  } else {
    // Build HTML for each todo item
    list.innerHTML = filtered.map(todo => `
      <li class="${todo.done ? 'done' : ''}" id="item-${todo.id}">
        <input
          type="checkbox"
          ${todo.done ? 'checked' : ''}
          onchange="toggleTodo(${todo.id})"
          aria-label="Mark as done"
        >
        <span>${escapeHtml(todo.text)}</span>
        <button class="del-btn" onclick="deleteTodo(${todo.id})" aria-label="Delete">✕</button>
      </li>
    `).join('');
  }

  // Update footer count
  const activeCount = todos.filter(t => !t.done).length;
  document.getElementById('count').textContent =
    `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
}

// ── Helper: prevent XSS by escaping HTML characters ─────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Allow pressing Enter to add a todo ──────────────────────────
document.getElementById('todo-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTodo();
});

// ── Initialize app on page load ──────────────────────────────────
loadTodos();
renderTodos();
