// ===========================
// calendario.js — Filtro de partidos
// ===========================

const filtros  = document.querySelectorAll('.filtro-btn');
const partidos = document.querySelectorAll('.partido-row');

filtros.forEach(btn => {
  btn.addEventListener('click', () => {

    // Activar botón
    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.getAttribute('data-filtro');

    partidos.forEach((row, i) => {
      const tipo = row.getAttribute('data-tipo');

      if (filtro === 'todos' || tipo === filtro) {
        row.classList.remove('oculto');
        row.style.animationDelay = `${i * 0.07}s`;
      } else {
        row.classList.add('oculto');
      }
    });
  });
});