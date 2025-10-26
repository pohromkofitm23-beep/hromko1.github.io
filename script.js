const listElement = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');
const addTodoBtn = document.getElementById('add-todo-btn');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodo(todo) {
  const textClass = todo.checked ? 'text-secondary text-decoration-line-through' : '';
  const isChecked = todo.checked ? 'checked' : '';

  return `
    <li class="list-group-item todo-item" data-id="${todo.id}">
      <input type="checkbox" class="form-check-input me-2" id="todo-${todo.id}" ${isChecked}>
      <label for="todo-${todo.id}" class="flex-grow-1"> 
        <span class="${textClass}">${todo.text}</span>
      </label>
      <button class="btn btn-danger btn-sm delete-btn">Видалити</button>
    </li>
  `;
}

function render() {
  const todoListHtml = todos.map(todo => renderTodo(todo)).join('');
  listElement.innerHTML = todoListHtml;
  updateCounter();
}

function updateCounter() {
  itemCountSpan.textContent = todos.length;
  const uncheckedCount = todos.filter(todo => !todo.checked).length;
  uncheckedCountSpan.textContent = uncheckedCount;
}

function newTodo() {
  const todoText = prompt('Введіть назву нової справи:');
  if (todoText !== null && todoText.trim() !== '') {
    const newTodoItem = {
      id: Date.now(), 
      text: todoText.trim(),
      checked: false
    };
    todos.push(newTodoItem);
    saveTodos();
    render();
  } else if (todoText !== null) {
      alert("Введіть назву справи");
  }
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  render();
}

function checkTodo(id) {
  const todoIndex = todos.findIndex(todo => todo.id === id);
  if (todoIndex > -1) {
    todos[todoIndex].checked = !todos[todoIndex].checked;
    saveTodos();
    render();
  }
}

addTodoBtn.addEventListener('click', newTodo);

listElement.addEventListener('click', function(event) {
  const target = event.target;
  const listItem = target.closest('.list-group-item');
  
  if (!listItem) return; 

  const todoId = Number(listItem.dataset.id);

  if (target.type === 'checkbox') {
    checkTodo(todoId);
  }
  else if (target.classList.contains('delete-btn')) {
    deleteTodo(todoId);
  }
});

render();
