// ===========================
// jugadores.js — Filtro de jugadores
// ===========================

const filtros = document.querySelectorAll('.filtro-btn');
const tarjetas = document.querySelectorAll('.jugador-card');

filtros.forEach(btn => {
  btn.addEventListener('click', () => {

    // 1. Activar botón seleccionado
    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.getAttribute('data-filtro');

    // 2. Mostrar u ocultar tarjetas con animación
    tarjetas.forEach((card, i) => {
      const posicion = card.getAttribute('data-posicion');

      if (filtro === 'todos' || posicion === filtro) {
        card.classList.remove('oculto');
        card.style.animationDelay = `${i * 0.06}s`;
      } else {
        card.classList.add('oculto');
      }
    });
  });
});