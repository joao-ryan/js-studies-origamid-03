/**
 * Exercícios: Objetos e Construtores
 *
 * 1. Crie uma função construtora 'Carro' com propriedades marca, modelo e preco.
 * 2. Adicione no Prototype um método 'buzinar' que mostra "Bi Bi".
 * 3. Crie 2 objetos a partir de Carro e faça os dois buzinarem.
 */

// --- Resposta ---

// 1. Construtor
function Carro(marca, modelo, preco) {
  this.marca = marca;
  this.modelo = modelo;
  this.preco = preco;
}

// 2. Prototype
Carro.prototype.buzinar = function () {
  console.log(`O ${this.modelo} fez: Bi Bi!`);
};

// 3. Instâncias
const civic = new Carro("Honda", "Civic", 120000);
const gol = new Carro("VW", "Gol", 50000);

civic.buzinar();
gol.buzinar();
