/**
 * Countdown (Contagem Regressiva)
 *
 * Lógica:
 * 1. Definir data futura (Ano Novo).
 * 2. Calcular diferença entre data futura e agora.
 * 3. Converter milissegundos em dias, horas, min, seg.
 * 4. Atualizar o DOM.
 * 5. Usar setInterval para rodar a cada segundo.
 */

// Data futura: 1 de Janeiro do Próximo Ano
const dataFutura = new Date("Jan 01 2026 00:00:00");

// Selecionando elementos
const diasEl = document.getElementById("dias");
const horasEl = document.getElementById("horas");
const minutosEl = document.getElementById("minutos");
const segundosEl = document.getElementById("segundos");

function atualizarCountdown() {
  const agora = new Date();
  const diferenca = dataFutura - agora; // Milissegundos

  // Cálculos matemáticos
  // 1000 ms = 1 seg
  // 60 seg = 1 min
  // 60 min = 1 hora
  // 24 horas = 1 dia

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
  const segundos = Math.floor((diferenca / 1000) % 60);

  // Atualizar no DOM (com zero à esquerda se precisar)
  diasEl.innerText = formatarTempo(dias);
  horasEl.innerText = formatarTempo(horas);
  minutosEl.innerText = formatarTempo(minutos);
  segundosEl.innerText = formatarTempo(segundos);
}

function formatarTempo(tempo) {
  // Se for menor que 10, coloca um '0' na frente (ex: 9 vira 09)
  return tempo < 10 ? `0${tempo}` : tempo;
}

// Iniciar intervalo
setInterval(atualizarCountdown, 1000);

// Rodar na hora para não esperar 1 seg
atualizarCountdown();
