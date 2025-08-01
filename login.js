document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-msg");

  if (username === "noufira" && password === "1234") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "todo.html";
  } else {
    errorMsg.textContent = "Invalid username or password.";
    errorMsg.style.display = "block"; 
  }
});
