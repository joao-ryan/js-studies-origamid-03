/**
 * 05. Getters e Setters
 *
 * Protegendo e manipulando dados ao acessar propriedades.
 */

const botao = {
  get tamanho() {
    return this._numero || 100; // _ é convenção para "privado"
  },
  set tamanho(numero) {
    // Posso validar antes de atribuir!
    if (typeof numero !== 'number') return;
    this._numero = numero;
  }
}

// Parece propriedade normal, mas roda função:
console.log(botao.tamanho); // 100 (Default)

botao.tamanho = "Texto"; // Ignora (validação)
console.log(botao.tamanho); // 100

botao.tamanho = 200; // Funciona
console.log(botao.tamanho); // 200


// Dentro de Classes
class User {
  constructor(nome) {
    this.nome = nome;
  }

  get nomeCompleto() {
    return `${this.nome} da Silva`;
  }
}

const user = new User("João");
console.log(user.nomeCompleto); // João da Silva
// user.nomeCompleto = "x"; // Não funciona (não tem Setter)
