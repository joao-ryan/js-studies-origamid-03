/**
 * 05. setTimeout e setInterval (Timers)
 *
 * Controlando o tempo.
 */

// 1. setTimeout (Executa UMA vez após X milissegundos)
// É assíncrono! O código continua rodando enquanto ele espera.
console.log("Início");

setTimeout(() => {
  console.log("Isso roda depois de 2 segundos");
}, 2000);

console.log("Fim"); // Isso aparece antes do timer!


// 2. setInterval (Executa REPETIDAMENTE a cada X ms)
// Loop infinito de tempo.
let contador = 0;
const meuIntervalo = setInterval(() => {
  contador++;
  console.log(`Contagem: ${contador}`);

  // Como parar? clearInterval
  if (contador >= 5) {
    clearInterval(meuIntervalo);
    console.log("Parou!");
  }
}, 1000); // 1 segundo
