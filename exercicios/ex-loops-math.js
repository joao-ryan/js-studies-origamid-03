/**
 * Exercícios: Loops e Math
 *
 * 1. Crie um loop que mostre no console os números ímpares de 0 a 20.
 * 2. Crie uma função que gere um número aleatório entre 1 e 50.
 * 3. Use For...of para mostrar todos os itens do array 'filmes' em Caixa Alta.
 */

// --- 1. Ímpares ---
console.log("--- Ex 1 ---");
for (let i = 0; i <= 20; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// --- 2. Random ---
console.log("--- Ex 2 ---");
function gerarAleatorio() {
  return Math.floor(Math.random() * 50) + 1;
}
console.log(gerarAleatorio());


// --- 3. Filmes ---
console.log("--- Ex 3 ---");
const filmes = ["Matrix", "Interestelar", "Duna"];

for (const filme of filmes) {
  console.log(filme.toUpperCase());
}
