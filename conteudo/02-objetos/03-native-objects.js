/**
 * 03. Native Objects e Métodos Estáticos
 *
 * JS já vem com vários construtores prontos.
 */

// 1. Object (O pai de todos)
const pessoa = {
  nome: "Ryan",
  idade: 25
}

// Object.keys(): Retorna array com as chaves
console.log(Object.keys(pessoa)); // ['nome', 'idade']

// Object.values(): Retorna array com valores
console.log(Object.values(pessoa)); // ['Ryan', 25]

// Object.entries(): Retorna array de arrays (chave/valor)
console.log(Object.entries(pessoa)); // [['nome', 'Ryan'], ['idade', 25]]

// Object.assign(): Combina objetos (ou copia)
const infoExtra = { cidade: "Rio" };
const pessoaCompleta = Object.assign({}, pessoa, infoExtra);
console.log(pessoaCompleta);


// 2. String (Construtor de texto)
const comida = "Pizza"; // String literal (primitivo)
// O JS embrulha temporariamente a primitiva num Objeto String para acessar métodos
console.log(comida.toUpperCase()); // PIZZA
console.log(comida.charAt(0)); // P


// 3. Array (Já vimos muito, mas lembrando que é um Construtor)
const lista = Array.from("Oi"); // Método estático
console.log(lista); // ['O', 'i']
