/**
 * Exercícios: Regex
 *
 * 1. Crie uma regex simples que valide se uma string contém "JavaScript".
 * 2. Limpe uma string, removendo tudo que NÃO for número.
 *    String: "R$ 200,50 - Compra: 3x"
 */

// --- Ex 1 (Validação) ---
const validador = /JavaScript/i;
const texto = "Eu amo javascript.";

if (validador.test(texto)) {
  console.log("Tem JS no texto!");
} else {
  console.log("Não tem :(");
}


// --- Ex 2 (Limpeza) ---
const sujeira = "R$ 200,50 - Compra: 3x";

// \D significa "Tudo que NÃO é Dígito"
// \d significa "Dígito"
const apenasNumeros = sujeira.replace(/\D/g, ""); // Troca tudo que não é num por vazio

console.log(apenasNumeros); // 200503
