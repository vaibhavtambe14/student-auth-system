// REGISTER
let registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let msg = document.getElementById("msg");

    if (name === "" || email === "" || password === "") {
      msg.textContent = "All fields are required!";
      return;
    }

    if (password !== confirmPassword) {
      msg.textContent = "Passwords do not match!";
      return;
    }

    let user = {
      name: name,
      email: email,
      password: password
    };

    localStorage.setItem(email, JSON.stringify(user));

    msg.textContent = "Registration Successful!";
  });
}


// LOGIN
let loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let msg = document.getElementById("loginMsg");

    let storedUser = localStorage.getItem(email);

    if (!storedUser) {
      msg.textContent = "User not found!";
      return;
    }

    let user = JSON.parse(storedUser);

    if (user.password === password) {
      localStorage.setItem("loggedInUser", email);
      window.location.href = "dashboard.html";
    } else {
      msg.textContent = "Incorrect password!";
    }
  });
}