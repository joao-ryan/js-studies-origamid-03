/**
 * 03. Eventos (Events)
 *
 * Reagindo a ações do usuário (clique, scroll, teclado).
 */

const botao = document.querySelector("button");

// 1. addEventListener
// Sintaxe: elemento.addEventListener("tipo", callback);
botao.addEventListener("click", () => {
  console.log("Clicou!");
});

// 2. O Objeto Evento (event)
// O callback recebe automaticamente um argumento com detalhes do evento.
function handleClick(event) {
  // preventDefault(): Previne o padrão (ex: link não abre, form não envia)
  event.preventDefault();

  console.log(event.target); // Quem foi clicado exatamente?
  console.log(event.currentTarget); // Quem tem o evento? (o this)
  console.log(event.x, event.y); // Posição do mouse
}

botao.addEventListener("click", handleClick);


// 3. Outros eventos comuns
window.addEventListener("scroll", () => {
  console.log("Scrollou a página");
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    console.log("Fechando modal...");
  }
});
