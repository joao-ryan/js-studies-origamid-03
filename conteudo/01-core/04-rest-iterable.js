/**
 * 04. Rest, Spread e Iterables
 *
 * Ferramentas poderosas para lidar com coleções de dados.
 */

// 1. Spread Operator (...) -> "Espalhar"
// Ele pega um item iterável (array, string) e espalha seus elementos.
const pares = [2, 4, 6];
const impares = [1, 3, 5];

const todos = [...pares, ...impares];
console.log(todos); // [2, 4, 6, 1, 3, 5]

const usuario = { nome: "Ryan", job: "Dev" };
const usuarioCompleto = { ...usuario, ativo: true };
console.log(usuarioCompleto); // { nome: "Ryan", job: "Dev", ativo: true }


// 2. Rest Operator (...) -> "O Resto"
// Usado em funções para pegar "o resto" dos argumentos.
function showPremios(vencedor, ...outros) {
  console.log(`Vencedor: ${vencedor}`);
  console.log(`Resto dos participantes: ${outros}`);
}

showPremios("João", "Maria", "Pedro", "Ana");
// Vencedor: João
// Resto: Maria,Pedro,Ana (Array)


// 3. Iterables
// São objetos que podem ser percorridos por loops (como o 'for...of').
// Arrays e Strings são iteráveis nativos.
const frase = "Oi";
const letras = [...frase]; // Espalha a string em array de letras
console.log(letras); // ['O', 'i']
