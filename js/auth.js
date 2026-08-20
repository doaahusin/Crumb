const registerForm = document.querySelector("#register-form");
const loginForm = document.querySelector("#login-form");
const message = document.querySelector("#auth-message");
const users = () => JSON.parse(localStorage.getItem("crumbUsers") || "[]");
function say(text, error = false) {
  message.textContent = text;
  message.className = `message ${error ? "error" : "success"}`;
}
registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#name").value.trim(),
    email = document.querySelector("#email").value.trim().toLowerCase(),
    password = document.querySelector("#password").value;
  let list = users();
  if (list.some((u) => u.email === email))
    return say("This email is already registered.", true);
  list.push({ name, email, password });
  localStorage.setItem("crumbUsers", JSON.stringify(list));
  localStorage.setItem("crumbUser", name);
  location.href = "./index.html";
});
loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.querySelector("#email").value.trim().toLowerCase(),
    password = document.querySelector("#password").value;
  const user = users().find(
    (u) => u.email === email && u.password === password,
  );
  if (!user) return say("Email or password is incorrect.", true);
  localStorage.setItem("crumbUser", user.name);
  location.href = "./index.html";
});
