/**
 * 04. Classes (ES6)
 *
 * "Açúcar sintático" sobre as Funções Construtoras.
 * Por baixo dos panos, o JS continua usando Prototype, mas a sintaxe fica parecida com Java/C#.
 */

class Animal {
  constructor(especie, cor) {
    this.especie = especie;
    this.cor = cor;
  }

  // Métodos definidos aqui vão automaticamente para o Prototype!
  comer() {
    console.log(`O ${this.especie} comeu.`);
  }
}

const cachorro = new Animal("Cachorro", "Caramelo");
cachorro.comer(); // O Cachorro comeu.

// Criando uma classe com propriedades estáticas
class Calculadora {
  static somar(a, b) {
    return a + b;
  }
}
// Métodos estáticos são chamados direto na Classe, não na instância
console.log(Calculadora.somar(10, 20)); // 30
// const c = new Calculadora(); c.somar(); // ERRO!
