
// CONTADOR DA NOSSA HISTÓRIA
const dataInicio = new Date(2023, 10, 29, 0, 0, 0);

function atualizarContador() {
  const elemento = document.getElementById("tempo");

  if (!elemento) return;

  const agora = new Date();
  const diferenca = agora - dataInicio;

  if (diferenca < 0) {
    elemento.textContent = "Nossa história está começando ♡";
    return;
  }

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const anos = Math.floor(dias / 365);
  const meses = Math.floor((dias % 365) / 30);
  const diasRestantes = dias - (anos * 365) - (meses * 30);

  elemento.textContent =
    `${anos} anos, ${meses} meses e ${diasRestantes} dias`;
}

atualizarContador();
setInterval(atualizarContador, 60000);


// SURPRESA DE ANIVERSÁRIO
const botaoAmor = document.getElementById("botao-amor");
const surpresa = document.getElementById("surpresa");

if (botaoAmor && surpresa) {
  botaoAmor.addEventListener("click", function() {

    if (botaoAmor.disabled) return;

    botaoAmor.disabled = true;
    botaoAmor.textContent = "Feliz aniversário, meu gatinho! ♡";

    surpresa.classList.add("mostrar");

    criarConfetes();
  });
}


// CONFETES
function criarConfetes() {
  const cores = ["#a83255", "#e8a1b5", "#f5c6d5", "#d4a0a8", "#ffffff"];

  for (let i = 0; i < 120; i++) {
    const confete = document.createElement("span");

    confete.classList.add("confete");
    confete.style.left = Math.random() * 100 + "vw";
    confete.style.backgroundColor =
      cores[Math.floor(Math.random() * cores.length)];

    confete.style.animationDuration = (2 + Math.random() * 3) + "s";
    confete.style.animationDelay = Math.random() * 0.8 + "s";
    confete.style.setProperty("--desvio", (Math.random() * 300 - 150) + "px");

    document.body.appendChild(confete);

    setTimeout(() => {
      confete.remove();
    }, 6000);
  }
}


// MÚSICA APOCALYPSE
const musica = document.getElementById("minhaMusica");
const botaoMusica = document.getElementById("botaoMusica");


// PLAYLIST ♡
const botoesPlaylist = document.querySelectorAll(".botao-playlist");

function pausarPlaylist() {
  botoesPlaylist.forEach((botao) => {
    const idAudio = botao.dataset.audio;
    const audio = document.getElementById(idAudio);

    if (audio) {
      audio.pause();
      botao.textContent = "♫ Tocar música";
      botao.classList.remove("tocando");
    }
  });
}


// BOTÃO DA MÚSICA APOCALYPSE
if (musica && botaoMusica) {
  botaoMusica.addEventListener("click", async function() {

    if (musica.paused) {
      // Impede duas músicas de tocarem ao mesmo tempo
      pausarPlaylist();

      try {
        await musica.play();
        botaoMusica.textContent = "♫ Pausar música";
      } catch (erro) {
        botaoMusica.textContent = "Não foi possível tocar ♡";
        console.error("Erro ao tocar a música:", erro);
      }

    } else {
      musica.pause();
      botaoMusica.textContent = "♫ Tocar nossa música";
    }
  });
}


// BOTÕES DAS MÚSICAS DA PLAYLIST
botoesPlaylist.forEach((botao) => {

  const idAudio = botao.dataset.audio;
  const audio = document.getElementById(idAudio);

  if (!audio) return;

  botao.addEventListener("click", async function() {

    // Se essa música já estiver tocando, pausa
    if (!audio.paused) {
      audio.pause();
      botao.textContent = "♫ Tocar música";
      botao.classList.remove("tocando");
      return;
    }

    // Pausa todas as outras músicas da playlist
    pausarPlaylist();

    // Também pausa Apocalypse, se estiver tocando
    if (musica && !musica.paused) {
      musica.pause();
      botaoMusica.textContent = "♫ Tocar nossa música";
    }

    try {
      await audio.play();

      botao.textContent = "♫ Pausar música";
      botao.classList.add("tocando");

    } catch (erro) {
      botao.textContent = "Não foi possível tocar ♡";
      console.error("Erro ao tocar música da playlist:", erro);
    }
  });

  // Quando a música terminar, o botão volta ao normal
  audio.addEventListener("ended", function() {
    botao.textContent = "♫ Tocar música";
    botao.classList.remove("tocando");
  });
});


// CORAÇÕES FLUTUANTES
function criarFlutuantes() {
  const elemento = document.createElement("span");

  elemento.classList.add("flutuante");
  elemento.textContent = "♥";

  elemento.style.left = Math.random() * 100 + "vw";
  elemento.style.fontSize = (12 + Math.random() * 15) + "px";
  elemento.style.animationDuration = (7 + Math.random() * 6) + "s";

  document.body.appendChild(elemento);

  setTimeout(() => {
    elemento.remove();
  }, 14000);
}

setInterval(criarFlutuantes, 700);
