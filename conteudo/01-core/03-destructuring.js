/**
 * 03. Destructuring (Desestruturação)
 *
 * Uma forma elegante de extrair dados de arrays ou objetos em variáveis distintas.
 */

// 1. Desestruturando ARRAYS
const frutas = ["Banada", "Uva", "Morango"];

const [primeira, segunda] = frutas;
console.log(primeira); // "Banana"
console.log(segunda);  // "Uva"

// Pulando itens (use vírgula vazia)
const [, , terceira] = frutas;
console.log(terceira); // "Morango"


// 2. Desestruturando OBJETOS (Muito usado no React!)
const cliente = {
  nome: "João",
  idade: 25,
  endereco: {
    cidade: "Rio",
    rua: "Av Brasil"
  }
};

// O nome da variável TEM que ser igual a chave (ou renomear)
const { nome, idade } = cliente;
console.log(nome, idade); // João 25

// Renomeando variáveis (nome: novoNome)
const { nome: nomeCliente } = cliente;
console.log(nomeCliente); // João

// Acessando aninhado
const { endereco: { cidade } } = cliente;
console.log(cidade); // Rio

// Valor Padrão (se não existir)
const { sobrenome = "Silva" } = cliente;
console.log(sobrenome); // Silva (não existia no obj original)
