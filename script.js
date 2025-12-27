const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");

let todos = [];

// Зареждане на задачи от LocalStorage
document.addEventListener("DOMContentLoaded", function () {
  const savedTodos = localStorage.getItem("todos");
  if (savedTodos) {
    todos = JSON.parse(savedTodos);

    // Обновяване на старите текстови задачи
    todos = todos.map((todo) => {
      if (typeof todo === "string") {
        return { text: todo, date: null, completed: false };
      }
      return todo;
    });

    renderTodos();
  }
});

// Функция за рендер на задачите
function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    // Текст с дата, ако има
    li.textContent = todo.date
      ? `${todo.text} (добавена: ${todo.date})`
      : todo.text;

    // Маркиране като completed
    if (todo.completed) {
      li.classList.add("completed");
    }

    li.addEventListener("click", function () {
      // toggle completed
      todos[index].completed = !todos[index].completed;

      if (todos[index].completed) {
        // ако е маркирана, изтриваме я от масива
        todos.splice(index, 1);
      }
      saveTodos();
      renderTodos();
    });

    list.appendChild(li);
  });
}

// Записване на todos в LocalStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Добавяне на нова задача
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  const now = new Date();
  const timestamp = now.toLocaleString();

  todos.push({ text: text, date: timestamp, completed: false });

  saveTodos();
  renderTodos();

  input.value = "";
});
