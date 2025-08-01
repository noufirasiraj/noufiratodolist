document.addEventListener("DOMContentLoaded", () => {
  // ✅ 1. Redirect if not logged in
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
    return;
  }

  // ✅ 2. Logout button functionality
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("loggedIn");
      window.location.href = "index.html";
    });
  }

  // ✅ 3. Fetch and display todos
  const todoList = document.getElementById("todo-list");
  const loading = document.getElementById("loading");

  fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json())
    .then(data => {
      console.log("✅ Fetched Todos from API:", data);
      loading.style.display = "none";

      data.slice(0, 10).forEach((todo, index) => {
        console.log(`Todo ${index + 1}:`, todo); // Log each todo

        const item = document.createElement("div");
        item.className = "todo-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        const label = document.createElement("span");
        label.textContent = todo.title;
        label.style.marginLeft = "10px"; // Optional spacing

        // Handle "Add" button
const addTaskBtn = document.getElementById("addTaskBtn");
const newTaskInput = document.getElementById("newTaskInput");

addTaskBtn.addEventListener("click", () => {
  const taskText = newTaskInput.value.trim();
  if (taskText === "") return;

  const item = document.createElement("div");
  item.className = "todo-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const label = document.createElement("span");
  label.textContent = taskText;

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      label.classList.add("completed");
    } else {
      label.classList.remove("completed");
    }
  });

  item.appendChild(checkbox);
  item.appendChild(label);
  todoList.prepend(item); // Adds on top
  newTaskInput.value = ""; // Clear input
});


// ❌ Don't add completed class initially
checkbox.checked = false;

// ✅ Toggle completed class on check/uncheck
checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    label.classList.add("completed");
  } else {
    label.classList.remove("completed");
  }

  console.log(`✅ Todo "${label.textContent}" marked as`, checkbox.checked ? "completed" : "not completed");
});

item.appendChild(checkbox);
item.appendChild(label);
todoList.appendChild(item);
      });
    })
    .catch(err => {
      console.error("❌ Error fetching todos:", err);
      loading.textContent = "Failed to load todos.";
    });
});
