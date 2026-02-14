const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");
const registerLink = document.getElementById("register-link");
const loginLink = document.getElementById("login-link");
const signInForm = document.querySelector(".sign-in form");
const signUpForm = document.querySelector(".sign-up form");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

// Mobile toggle links
if (registerLink) {
  registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    container.classList.add("active");
  });
}

if (loginLink) {
  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    container.classList.remove("active");
  });
}

// Form validation and submission
signInForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = signInForm.querySelector('input[type="email"]').value;
  const password = signInForm.querySelector('input[type="password"]').value;

  // if (!email || !password) {
  //   alert("Please fill in all fields.");
  //   return;
  // }

  // Simulate login
  // alert("Sign In successful! (Demo)");
});

signUpForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = signUpForm.querySelector('input[type="text"]').value;
  const email = signUpForm.querySelector('input[type="email"]').value;
  const password = signUpForm.querySelector('input[type="password"]').value;

  // if (!name || !email || !password) {
  //   alert("Please fill in all fields.");
  //   return;
  // }

  // if (password.length < 6) {
  //   alert("Password must be at least 6 characters.");
  //   return;
  // }

  // Simulate registration
  // alert("Sign Up successful! (Demo)");
});
