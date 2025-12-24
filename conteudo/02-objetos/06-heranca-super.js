/**
 * 06. Herança e Super
 *
 * Reaproveitando código de outras classes.
 */

class Veiculo {
  constructor(rodas) {
    this.rodas = rodas;
  }

  acelerar() {
    console.log("Acelerou...");
  }
}

// Moto ESTENDE (herda de) Veiculo
class Moto extends Veiculo {
  constructor(capacete) {
    // OBRIGATÓRIO chamar super() antes de usar 'this' em construtor de herança
    super(2); // Chama o construtor do PAI (Veiculo) passando rodas = 2
    this.capacete = capacete;
  }

  // Sobrescrevendo método (Polimorfismo)
  acelerar() {
    super.acelerar(); // Posso chamar o método do pai original
    console.log("Moto empinou muito rápido!");
  }
}

const cb500 = new Moto(true);
console.log(cb500.rodas); // 2 (Veio do pai)
console.log(cb500.capacete); // true (Da moto)

cb500.acelerar();
// Saída:
// Acelerou...
// Moto empinou muito rápido!
