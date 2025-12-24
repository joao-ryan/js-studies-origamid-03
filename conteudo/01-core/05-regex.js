/**
 * 05. Regex (Expressão Regular)
 *
 * Padrões utilizados para selecionar combinções de caracteres em uma string.
 * É uma linguagem dentro da linguagem.
 */

// Criando: /padrao/flags
// Flags comuns:
// g: global (procura todas as ocorrências)
// i: case insensitive (ignora maiúsculas/minúsculas)

const texto = "JavaScript é legal. Java é diferente.";
const padrao = /Java/g;

// 1. Métodos de STRING
console.log("--- String Methods ---");

// match(): Retorna array com resultados
const resultados = texto.match(padrao);
console.log(resultados); // ['Java', 'Java']

// replace(): Substitui
const novoTexto = texto.replace(/Java/g, "Type");
console.log(novoTexto); // TypeScript é legal. Type é diferente.

// split(): Divide usando regex
const csv = "Joao,Maria;Pedro-Ana";
// Separa por virgula, ponto-e-virgula ou traço
const nomes = csv.split(/[,;\-]/);
console.log(nomes); // ['Joao', 'Maria', 'Pedro', 'Ana']


// 2. Métodos de REGEX
console.log("--- Regex Methods ---");

// test(): Retorna true ou false (O mais usado para validação)
const emailRegex = /^[a-z0-9.]+@[a-z0-9]+\.[a-z]+$/i;
console.log(emailRegex.test("ryan@email.com")); // true
console.log(emailRegex.test("ryan.com"));       // false
