/**
 * 01. Constructor Functions (Funções Construtoras)
 *
 * Antes das classes, usávamos funções para criar "moldes" de objetos.
 * A convenção é iniciar o nome com Letra Maiúscula (PascalCase).
 */

function Carro(marca, preco) {
  // 'this' refere-se ao objeto sendo criado agora.
  this.marca = marca;
  this.preco = preco;

  // Método (Não recomendado colocar aqui, melhor no prototype, veremos depois)
  this.andar = function () {
    console.log(`${this.marca} andou!`);
  }
}

// O operador 'new' faz a mágica:
// 1. Cria um novo objeto vazio {}
// 2. Define o protótipo desse objeto
// 3. Aponta o 'this' para esse novo objeto
// 4. Retorna o objeto
const honda = new Carro("Honda", 4000);
const fiat = new Carro("Fiat", 3000);

console.log(honda.marca); // Honda
honda.andar(); // Honda andou!


// Exemplo real: DOM
// const li = new HTMLLIElement(); // (Isso acontece por baixo dos panos no browser)
