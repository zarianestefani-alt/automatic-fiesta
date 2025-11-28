// Show/hide login and register forms
function showForm(formId) {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  
  if (loginForm) loginForm.classList.remove('active');
  if (registerForm) registerForm.classList.remove('active');
  
  const targetForm = document.getElementById(formId);
  if (targetForm) targetForm.classList.add('active');
}

// Login form handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const res = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',  
        body: JSON.stringify({
          username: document.getElementById('login-username').value,
          password: document.getElementById('login-password').value
        })
      });
      const data = await res.json();
      alert(data.message || data.error);
      if (data.message) window.location.href = '/index.html';
    } catch (error) {
      console.error('Login error:', error);
      alert('Network error. Check console.');
    }
  });
}

// Register form handler
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const res = await fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', 
        body: JSON.stringify({
          username: document.getElementById('register-username').value,
          email: document.getElementById('register-email').value,
          password: document.getElementById('register-password').value
        })
      });
      const data = await res.json();
      alert(data.message || data.error);
      if (data.message) showForm('login-form');
    } catch (error) {
      console.error('Register error:', error);
      alert('Network error. Check console.');
    }
  });
}

// Logout button handler
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    try {
      const res = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
      });
      const data = await res.json();
      if (res.ok) {
        // Redirect immediately without alert
        window.location.href = '/login.html'; 
      } else {
        alert('Logout failed: ' + data.error);
      }
    } catch (error) {
      console.error('Logout error:', error);
      alert('Network error during logout');
    }
  });
}

