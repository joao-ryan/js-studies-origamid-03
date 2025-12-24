/**
 * 02. Classes e Atributos
 *
 * Manipulando a estilização e propriedades dos elementos.
 */

const menu = document.querySelector(".menu");

// 1. ClassList (Lista de Classes)
// É um objeto especial para manipular classes CSS.
menu.classList.add("ativo"); // Adiciona classe
menu.classList.remove("azul"); // Remove classe
menu.classList.toggle("aberto"); // Se tem, tira. Se não tem, coloca. (Ótimo para menus!)

if (menu.classList.contains("ativo")) {
  console.log("Menu está ativo!");
}

// 2. Attributes (Atributos HTML: href, src, alt, id...)
const link = document.querySelector("a");

// Get (Ler)
console.log(link.getAttribute("href")); // Pega o valor exato escrito no HTML

// Set (Escrever/Alterar)
link.setAttribute("href", "https://google.com");
link.setAttribute("target", "_blank");

// Remove (Remover)
link.removeAttribute("id");


// Propriedades Diretas (Read/Write)
// Muitos atributos podem ser acessados direto com pontos no JS
link.href = "https://origamid.com"; // Cuidado: .href retorna o link absoluto completo!
link.className = "nova-classe"; // Substitui TODAS as classes strings
