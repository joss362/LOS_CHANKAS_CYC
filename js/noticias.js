// ===========================
// noticias.js — Filtro por categoría
// ===========================

const filtros  = document.querySelectorAll('.filtro-btn');
const noticias = document.querySelectorAll('.noticia-card-full');

filtros.forEach(btn => {
  btn.addEventListener('click', () => {

    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.getAttribute('data-filtro');

    noticias.forEach((card, i) => {
      const categoria = card.getAttribute('data-categoria');

      if (filtro === 'todos' || categoria === filtro) {
        card.classList.remove('oculto');
        card.style.animationDelay = `${i * 0.07}s`;
      } else {
        card.classList.add('oculto');
      }
    });
  });
});