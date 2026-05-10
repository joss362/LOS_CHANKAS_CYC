// ===========================
// galeria.js — Filtro + Lightbox
// ===========================

const filtros = document.querySelectorAll('.filtro-btn');
const items   = document.querySelectorAll('.galeria-item');
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightbox-img');
const lightboxCat  = document.getElementById('lightbox-cat');
const lightboxDesc = document.getElementById('lightbox-desc');
const btnClose = document.getElementById('lightbox-close');
const btnPrev  = document.getElementById('lightbox-prev');
const btnNext  = document.getElementById('lightbox-next');

let itemsVisibles = [];
let indiceActual  = 0;

// ---- Filtro ----
filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.getAttribute('data-filtro');

    items.forEach((item, i) => {
      const cat = item.getAttribute('data-categoria');
      if (filtro === 'todos' || cat === filtro) {
        item.classList.remove('oculto');
        item.style.animationDelay = `${i * 0.06}s`;
      } else {
        item.classList.add('oculto');
      }
    });
  });
});

// ---- Lightbox: abrir ----
items.forEach(item => {
  item.addEventListener('click', () => {
    itemsVisibles = [...document.querySelectorAll('.galeria-item:not(.oculto)')];
    indiceActual  = itemsVisibles.indexOf(item);
    mostrarLightbox(indiceActual);
  });
});

function mostrarLightbox(index) {
  const item = itemsVisibles[index];
  const img  = item.querySelector('.galeria-img');
  const cat  = item.querySelector('.galeria-categoria').textContent;
  const desc = item.querySelector('.galeria-desc').textContent;
  const emoji = item.querySelector('.galeria-emoji').textContent;
  const bg   = img.style.background;

  lightboxImg.style.background = bg;
  lightboxImg.innerHTML = `<span style="font-size:7rem">${emoji}</span>`;
  lightboxCat.textContent  = cat;
  lightboxDesc.textContent = desc;

  lightbox.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

// ---- Lightbox: cerrar ----
function cerrarLightbox() {
  lightbox.classList.remove('activo');
  document.body.style.overflow = '';
}

btnClose.addEventListener('click', cerrarLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) cerrarLightbox();
});

// ---- Lightbox: navegar ----
btnPrev.addEventListener('click', e => {
  e.stopPropagation();
  indiceActual = (indiceActual - 1 + itemsVisibles.length) % itemsVisibles.length;
  mostrarLightbox(indiceActual);
});

btnNext.addEventListener('click', e => {
  e.stopPropagation();
  indiceActual = (indiceActual + 1) % itemsVisibles.length;
  mostrarLightbox(indiceActual);
});

// ---- Teclado ----
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('activo')) return;
  if (e.key === 'Escape')     cerrarLightbox();
  if (e.key === 'ArrowLeft')  { indiceActual = (indiceActual - 1 + itemsVisibles.length) % itemsVisibles.length; mostrarLightbox(indiceActual); }
  if (e.key === 'ArrowRight') { indiceActual = (indiceActual + 1) % itemsVisibles.length; mostrarLightbox(indiceActual); }
});