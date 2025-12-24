/**
 * 04. Async / Await
 *
 * É uma "maquiagem" (Syntactic Sugar) em cima das Promises.
 * Permite escrever código assíncrono como se fosse síncrono (linha após linha).
 * Torna a leitura MUITO mais fácil.
 */

async function puxarDados() {
  try {
    // 'await' PAUSA a execução da função até a promise resolver.
    const response = await fetch("https://viacep.com.br/ws/01001000/json/");

    // Só executa a linha de baixo quando o fetch terminar
    const json = await response.json();

    console.log("Dados recebidos:", json.logradouro);

  } catch (erro) {
    // O bloco try/catch substitui o .catch()
    console.log("Deu ruim:", erro);
  }
}

puxarDados();
console.log("O JS não espera o await, ele segue a vida aqui fora.");
