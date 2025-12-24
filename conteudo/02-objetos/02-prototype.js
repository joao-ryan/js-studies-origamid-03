/**
 * 02. Prototype (Protótipo)
 *
 * Todo objeto em JS tem um link interno para outro objeto: o protótipo.
 * É como uma "herança". Se o JS não acha a propriedade no objeto, ele procura no protótipo.
 */

function Pessoa(nome, idade) {
  this.nome = nome;
  this.idade = idade;
}

// Adicionando métodos ao Prototype (Melhor prática que colocar dentro do construtor)
// Pq? Assim o método é criado UMA VEZ SÓ na memória e compartilhado por todas as pessoas.
Pessoa.prototype.andar = function () {
  return this.nome + " andou 100 metros.";
};

Pessoa.prototype.nadar = function () {
  return this.nome + " nadou.";
};

const ryan = new Pessoa("Ryan", 25);

console.log(ryan.nome); // Ryan (Está no objeto)
console.log(ryan.andar()); // Ryan andou... (Está no protótipo!)

// Cadeia de Protótipos:
// ryan -> Pessoa.prototype -> Object.prototype -> null

console.log(ryan.toString());
// toString() não está em ryan, nem em Pessoa.prototype.
// O JS achou lá em Object.prototype!
