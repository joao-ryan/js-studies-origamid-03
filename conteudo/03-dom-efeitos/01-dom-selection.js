/**
 * 01. Seleção de Elementos (DOM)
 *
 * Para manipular a tela, precisamos primeiro selecionar os "nós" (elementos HTML).
 */

// 1. getElementById
// Seleciona pelo ID único. Rápido, mas retorna apenas UM elemento.
const titulo = document.getElementById("titulo-principal");
console.log(titulo);

// 2. getElementsByClassName / getElementsByTagName
// Retorna uma HTMLCollection (Parece array, mas não é! Não tem forEach).
// É "Vivo" (se mudar o DOM, ele atualiza sozinho).
const itensLista = document.getElementsByClassName("item");
console.log(itensLista.length);


// 3. querySelector (O Melhor)
// Seleciona usando sintaxe de CSS. Retorna o PRIMEIRO que achar.
const primeiroItem = document.querySelector(".item"); // Pela classe
const linkInterno = document.querySelector('[href^="#"]'); // Atributo CSS avançado


// 4. querySelectorAll (O Poderoso)
// Retorna uma NodeList.
// NodeList É estático (não atualiza sozinho) e TEM forEach nativo!
const imagens = document.querySelectorAll("img");

imagens.forEach((img) => {
  console.log(img.src);
});


// DICA DE OURO: Converta para Array real se precisar de map/filter
const arrayImagens = Array.from(imagens);
arrayImagens.map(img => img.src);
