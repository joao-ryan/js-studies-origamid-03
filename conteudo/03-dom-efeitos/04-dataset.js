/**
 * 04. Dataset (data-*)
 *
 * Uma forma de embutir dados personalizados no HTML sem usar classes ou IDs gambiarrados.
 * No HTML: <div data-cor="azul" data-tempo="500"></div>
 */

const div = document.querySelector("div");

// Acessando no JS via propriedade .dataset
// O JS converte kebab-case (data-tempo-animacao) para CamelCase (tempoAnimacao).

// Ler
const cor = div.dataset.cor; // "azul"
const tempo = div.dataset.tempo; // "500" (Sempre string!)

// Escrever
div.dataset.altura = 1000; // Cria data-altura="1000" no HTML

// Deletar
delete div.dataset.cor;


// Exemplo Prático: Tooltip
// <span data-tooltip="Essa é a dica">Passe o mouse</span>
// No CSS: [data-tooltip]::after { content: attr(data-tooltip); }
