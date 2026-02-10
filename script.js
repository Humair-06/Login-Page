apps)

// Registration
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("regUsername").value;
  const password = document.getElementById("regPassword").value;

  if (localStorage.getItem(username)) {
    document.getElementById("registerMsg").innerText = "User already exists!";
    document.getElementById("registerMsg").style.color = "red";
    return;
  }

  localStorage.setItem(username, password);
  document.getElementById("registerMsg").innerText = "Registration successful!";
  document.getElementById("registerMsg").style.color = "green";

  document.getElementById("registerForm").reset();
});

// Login
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const storedPassword = localStorage.getItem(username);

  if (storedPassword && storedPassword === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("loginMsg").innerText = "Invalid credentials!";
    document.getElementById("loginMsg").style.color = "red";
  }
});
