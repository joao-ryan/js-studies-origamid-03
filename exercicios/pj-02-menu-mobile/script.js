/**
 * Menu Mobile
 *
 * Lógica: Adicionar classe 'active' ao nav quando clicar no botão.
 * Importante: Acessibilidade (aria-expanded).
 */

const btnMobile = document.getElementById('btn-mobile');

function toggleMenu(event) {
  if (event.type === 'touchstart') event.preventDefault();

  // Seleciona o NAV (pai do botão)
  const nav = document.querySelector('.nav');

  // Toggle da classe
  nav.classList.toggle('active');

  // Acessibilidade
  const active = nav.classList.contains('active');
  event.currentTarget.setAttribute('aria-expanded', active);

  if (active) {
    event.currentTarget.setAttribute('aria-label', 'Fechar Menu');
  } else {
    event.currentTarget.setAttribute('aria-label', 'Abrir Menu');
  }
}

// Evento de click para mouse e touchstart para mobile (responde mais rápido)
// Mas cuidado para o botão mobile existir (usei classe .btn-mobile no HTML, mas querySelector no JS)
// O id era inexistente, vou corrigir a seleção:

const btn = document.querySelector('.btn-mobile');

if (btn) {
  btn.addEventListener('click', toggleMenu);
  btn.addEventListener('touchstart', toggleMenu);
}
