/**
 * Lógica do Modal
 *
 * 1. Selecionar Botão Abrir, Botão Fechar e Container.
 * 2. Criar função 'toggleModal'.
 * 3. Adicionar eventos de click.
 * 4. Fechar ao clicar fora.
 */

const botaoAbrir = document.querySelector('[data-modal="abrir"]');
const botaoFechar = document.querySelector('[data-modal="fechar"]');
const containerModal = document.querySelector('[data-modal="container"]');

if (botaoAbrir && botaoFechar && containerModal) {

  function toggleModal(event) {
    event.preventDefault();
    containerModal.classList.toggle('ativo');
  }

  function cliqueForaModal(event) {
    // 'this' aqui é o container. 'target' é onde clicou.
    // Se eu clicar na caixa branca (modal), o target é a caixa, mas o this é o fundo.
    // Então só fecha se target === this (clicou no fundo escuro).
    if (event.target === this) {
      toggleModal(event);
    }
  }

  botaoAbrir.addEventListener('click', toggleModal);
  botaoFechar.addEventListener('click', toggleModal);
  containerModal.addEventListener('click', cliqueForaModal);
}
