/**
 * 02. Math e Números
 *
 * O objeto Math é uma caixa de ferramentas matemática nativa.
 */

const pi = Math.PI;
console.log(pi); // 3.14159...

const n = -5;

// 1. Absoluto (Tira o sinal negativo)
console.log(Math.abs(n)); // 5

// 2. Arredondamento
const quebrado = 3.6;

console.log(Math.ceil(quebrado));  // 4 (Teto - sempre pra cima)
console.log(Math.floor(quebrado)); // 3 (Chão - sempre pra baixo)
console.log(Math.round(quebrado)); // 4 (Arredonda pro mais próximo: .5 vai pra cima)

// 3. Máximo e Mínimo
console.log(Math.max(5, 10, 20, 2)); // 20
console.log(Math.min(5, 10, 20, 2)); // 2

// 4. Random (Aleatório)
// Math.random() retorna um número entre 0 e 1 (ex: 0.832...)
const aleatorio = Math.random();
console.log(aleatorio);

// Gerar número aleatório entre 0 e 100
const entre0e100 = Math.floor(Math.random() * 100);
console.log(entre0e100);

// Gerar entre min e max (Fórmula mágica)
// Math.floor(Math.random() * (max - min + 1)) + min;
const min = 10;
const max = 20;
const entre10e20 = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`Aleatório entre ${min} e ${max}: ${entre10e20}`);
