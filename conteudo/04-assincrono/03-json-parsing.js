/**
 * 03. JSON Parsing
 *
 * Comunicação entre Front e Back quase sempre é via texto (String).
 * O JSON (JavaScript Object Notation) é o formato padrão.
 */

// 1. Objeto JS -> String JSON (Para enviar pro servidor)
const usuario = {
  id: 1,
  nome: "Ryan",
  skills: ["JS", "React"]
};

// JSON.stringify
const stringJson = JSON.stringify(usuario);
console.log(stringJson);
// '{"id":1,"nome":"Ryan","skills":["JS","React"]}' (Tudo vira texto)


// 2. String JSON -> Objeto JS (Ao receber do servidor)
const respostaServidor = '{"cor": "azul", "largura": 200}';

// JSON.parse
const config = JSON.parse(respostaServidor);
console.log(config.cor); // azul
// console.log(respostaServidor.cor); // ERRO! String não tem propriedade cor.
