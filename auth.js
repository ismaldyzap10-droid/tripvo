function registrarUsuario(e) {
  e.preventDefault();
  const db = getDB();
  const nombre = document.getElementById('reg-nombre').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const telefono = document.getElementById('reg-telefono').value.trim();
  const password = document.getElementById('reg-password').value;

  if (db.usuarios.some(u => u.email === email)) {
    return mostrarAlerta('auth-msg', 'Este correo ya está registrado.', 'error');
  }

  const nuevoUsuario = { id: Date.now(), nombre, email, telefono, password, rol: 'cliente' };
  db.usuarios.push(nuevoUsuario);
  saveDB(db);
  localStorage.setItem('tripvo_user', JSON.stringify(nuevoUsuario));
  window.location.href = 'mi-cuenta.html';
}

function iniciarSesion(e) {
  e.preventDefault();
  const db = getDB();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const user = db.usuarios.find(u => u.email === email && u.password === password);
  if (!user) {
    return mostrarAlerta('auth-msg', 'Correo o contraseña incorrectos.', 'error');
  }

  localStorage.setItem('tripvo_user', JSON.stringify(user));
  window.location.href = user.rol === 'admin' ? 'admin.html' : 'mi-cuenta.html';
}

function cargarPerfil() {
  const user = getCurrentUser();
  if (!user) return (window.location.href = 'login.html');
  document.getElementById('perf-nombre').value = user.nombre;
  document.getElementById('perf-email').value = user.email;
  document.getElementById('perf-telefono').value = user.telefono || '';
}

function actualizarPerfil(e) {
  e.preventDefault();
  const db = getDB();
  const user = getCurrentUser();
  const idx = db.usuarios.findIndex(u => u.id === user.id);
  db.usuarios[idx].nombre = document.getElementById('perf-nombre').value.trim();
  db.usuarios[idx].telefono = document.getElementById('perf-telefono').value.trim();
  saveDB(db);
  localStorage.setItem('tripvo_user', JSON.stringify(db.usuarios[idx]));
  renderNavbar();
  mostrarAlerta('perfil-msg', 'Datos del perfil actualizados correctamente.', 'success');
}

function mostrarAlerta(id, texto, tipo) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = `<div class="alert alert-${tipo}">${texto}</div>`;
}
