/**
 * 05. Métodos HTTP e API REST
 *
 * Quando falamos com uma API, usamos "verbos" para dizer o que queremos.
 */

/*
    GET     -> Pegar dados (Padrão do navegador e fetch)
    POST    -> Criar dados
    PUT     -> Atualizar dados (Tudo)
    PATCH   -> Atualizar dados (Parcial)
    DELETE  -> Deletar dados
*/

// Exemplo de POST (Enviando dados)
const urlPost = "https://jsonplaceholder.typicode.com/posts";

async function criarPost() {
  const dados = {
    title: 'Meu Post',
    body: 'Conteúdo do post...',
    userId: 1,
  };

  const response = await fetch(urlPost, {
    method: "POST", // Muda o verbo
    headers: {
      "Content-Type": "application/json; charset=UTF-8", // Avisa que é JSON
    },
    body: JSON.stringify(dados) // Transforma obj em string JSON
  });

  const json = await response.json();
  console.log("Criado com sucesso! ID:", json.id);
}

criarPost();
