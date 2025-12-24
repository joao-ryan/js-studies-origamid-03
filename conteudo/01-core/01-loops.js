/**
 * 01. Loops e Repetições (Laços)
 *
 * O JavaScript oferece diversas formas de repetir código.
 * Vamos ver além do básico 'for'.
 */

const carros = ["Ford", "Fiat", "Honda", "Toyota"];

// 1. For Loop (O Clássico)
// Bom quando precisamos do índice ou de um controle preciso.
console.log("--- FOR Clássico ---");
for (let i = 0; i < carros.length; i++) {
    console.log(carros[i]);
}

// 2. While (Enquanto)
// Use quando não sabemos exatamente quantas vezes vai rodar.
console.log("--- While ---");
let i = 0;
while (i < 3) { // Roda 3 vezes
    console.log("Loop While " + i);
    i++;
}

// 3. For...Of (O Moderno para Arrays)
// Introduzido no ES6. É mais limpo e direto.
// Itera sobre os VALORES.
console.log("--- For...Of ---");
for (const carro of carros) {
    console.log(carro);
}

// 4. For...In (Para Objetos)
// Itera sobre as CHAVES (propriedades) de um objeto.
console.log("--- For...In ---");
const carroObj = {
    marca: "Ford",
    ano: 2020,
    cor: "Azul"
};

for (const chave in carroObj) {
    console.log(`${chave}: ${carroObj[chave]}`);
}

// DICA: Não use For...In para Arrays se a ordem importar, use For...Of ou forEach.
