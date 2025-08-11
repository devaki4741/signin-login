function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '{}');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function encode(pwd) { return btoa(pwd); }
function decode(enc) { return atob(enc); }

function signupHandler() {
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value;

  if (!username || !password) { alert('Please fill in both fields.'); return; }

  const users = getUsers();
  if (users[username]) { alert('Username already exists. Choose another.'); return; }

  users[username] = encode(password);
  saveUsers(users);
  alert('Account created! You can now log in.');
  window.location.href = 'login.html';
}

function loginHandler() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;

  const users = getUsers();
  if (!users[username]) { alert('No account with that username.'); return; }

  if (users[username] === encode(password)) {
    localStorage.setItem('loggedInUser', username);
    window.location.href = 'welcome.html';
  } else {
    alert('Invalid password.');
  }
}

function logoutHandler() {
  localStorage.removeItem('loggedInUser');
  window.location.href = 'login.html';
}

function showWelcome() {
  const user = localStorage.getItem('loggedInUser');
  if (!user) { window.location.href = 'login.html'; return; }

  const welcome = document.getElementById('welcome-msg');
  const info = document.getElementById('user-info');
  welcome.textContent = `Welcome, ${user}!`;
  info.textContent = `You are logged in as ${user}.`;
}
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('signup-btn')) {
    document.getElementById('signup-btn').addEventListener('click', signupHandler);
  }
  if (document.getElementById('login-btn')) {
    document.getElementById('login-btn').addEventListener('click', loginHandler);
  }
  if (document.getElementById('logout-btn')) {
    document.getElementById('logout-btn').addEventListener('click', logoutHandler);
  }
  if (document.getElementById('welcome-msg')) {
    showWelcome();
  }
});
