script.js
// Simple hash function
function hashPassword(password) {
  return btoa(password);
}

// Register
function registerUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (!username || !password) {
    error.innerText = "Please fill all fields.";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[username]) {
    error.innerText = "Username already exists.";
    return;
  }

  users[username] = {
    password: hashPassword(password),
    streak: 0,
    history: []
  };

  localStorage.setItem("users", JSON.stringify(users));
  window.location.href = "index.html";
}

// Login
function loginUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[username] || users[username].password !== hashPassword(password)) {
    error.innerText = "Invalid username or password.";
    return;
  }

  localStorage.setItem("currentUser", username);
  window.location.href = "dashboard.html";
}