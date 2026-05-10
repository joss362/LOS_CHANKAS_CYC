// ===========================
// contacto.js — Validación del formulario
// ===========================

function enviarFormulario() {
  const nombre  = document.getElementById('nombre');
  const email   = document.getElementById('email');
  const asunto  = document.getElementById('asunto');
  const mensaje = document.getElementById('mensaje');

  let valido = true;

  // Limpiar errores previos
  limpiarError(nombre,  'error-nombre');
  limpiarError(email,   'error-email');
  limpiarError(asunto,  'error-asunto');
  limpiarError(mensaje, 'error-mensaje');

  // Validar nombre
  if (nombre.value.trim().length < 3) {
    mostrarError(nombre, 'error-nombre', 'Ingresa tu nombre completo.');
    valido = false;
  }

  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    mostrarError(email, 'error-email', 'Ingresa un correo válido.');
    valido = false;
  }

  // Validar asunto
  if (!asunto.value) {
    mostrarError(asunto, 'error-asunto', 'Selecciona un asunto.');
    valido = false;
  }

  // Validar mensaje
  if (mensaje.value.trim().length < 10) {
    mostrarError(mensaje, 'error-mensaje', 'El mensaje debe tener al menos 10 caracteres.');
    valido = false;
  }

  if (!valido) return;

  // Simular envío
  const btn = document.getElementById('btn-enviar');
  btn.textContent = 'Enviando...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  setTimeout(() => {
    document.getElementById('contacto-form').style.display = 'none';
    document.getElementById('form-success').style.display  = 'flex';
  }, 1500);
}

function mostrarError(campo, errorId, mensaje) {
  campo.classList.add('error');
  document.getElementById(errorId).textContent = mensaje;
}

function limpiarError(campo, errorId) {
  campo.classList.remove('error');
  document.getElementById(errorId).textContent = '';
}

// Limpiar error al escribir
['nombre','email','asunto','mensaje'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => limpiarError(el, `error-${id}`));
});