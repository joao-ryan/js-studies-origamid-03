/**
 * 01. Promises (Promessas)
 *
 * O JavaScript é single-threaded (uma coisa de cada vez).
 * Promises são a forma de lidar com coisas que demoram (ex: DB, API) sem travar o sistema.
 *
 * Estados:
 * - Pending (Pendente): Está fazendo o trabalho...
 * - Resolved (Resolvida): Deu tudo certo! (.then)
 * - Rejected (Rejeitada): Deu erro... (.catch)
 */

const promessa = new Promise((resolve, reject) => {
  const condição = true;

  // Simulando demora
  setTimeout(() => {
    if (condição) {
      resolve("Deu certo! Dados aqui.");
    } else {
      reject(Error("Um erro aconteceu."));
    }
  }, 1000);
});

// Consumindo a Promise
promessa
  .then((resultado) => {
    console.log(resultado); // "Deu certo! Dados aqui."
    return "Posso retornar outra coisa pro próximo then";
  })
  .then((segundoResultado) => {
    console.log(segundoResultado);
  })
  .catch((erro) => {
    console.log("Cai aqui se der erro:", erro);
  })
  .finally(() => {
    console.log("Acabou, independente de erro ou acerto.");
  });
