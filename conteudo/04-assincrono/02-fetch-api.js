/**
 * 02. Fetch API
 *
 * A forma nativa e moderna de fazer requisições HTTP (AJAX) no navegador.
 * O Fetch RETORNA UMA PROMISE!
 */

// URL de exemplo (API pública de CEP)
const url = "https://viacep.com.br/ws/01001000/json/";

fetch(url)
  .then(response => {
    // O primeiro retorno é a resposta HTTP "crua" (headers, status, etc).
    // Precisamos converter o corpo para JSON (isso também retorna uma promise!)
    console.log("Status:", response.status); // 200
    return response.json();
  })
  .then(json => {
    // AQUI SIM temos os dados
    console.log("CEP:", json.cep);
    console.log("Rua:", json.logradouro);
  })
  .catch(erro => {
    console.log("Erro na rede ou URL inválida", erro);
  });

// DICA: Se o status for 404, o fetch NÃO entra no catch (apenas erro de rede entra).
// Você tem que verificar response.ok manualmente.
