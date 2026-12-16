
// CONTADOR DA NOSSA HISTÓRIA ♡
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


// SURPRESA DE ANIVERSÁRIO ♡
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

    setTimeout(() => confete.remove(), 6000);
  }
}


// MÚSICA APOCALYPSE ♡
const musica = document.getElementById("minhaMusica");
const botaoMusica = document.getElementById("botaoMusica");


// PLAYLIST ♡
const botoesPlaylist = document.querySelectorAll(".botao-playlist");

function atualizarBotaoMusica() {
  if (botaoMusica && musica) {
    botaoMusica.textContent = musica.paused
      ? "♫ Tocar nossa música"
      : "♫ Pausar música";
  }
}

function pausarPlaylist() {
  botoesPlaylist.forEach((botao) => {
    const audio = document.getElementById(botao.dataset.audio);

    if (audio) {
      audio.pause();
      botao.textContent = "♫ Tocar música";
      botao.classList.remove("tocando");
    }
  });
}

function atualizarBotoesPlaylist() {
  botoesPlaylist.forEach((botao) => {
    const audio = document.getElementById(botao.dataset.audio);

    if (!audio) return;

    if (audio.paused) {
      botao.textContent = "♫ Tocar música";
      botao.classList.remove("tocando");
    } else {
      botao.textContent = "♫ Pausar música";
      botao.classList.add("tocando");
    }
  });
}


// BOTÃO APOCALYPSE
if (musica && botaoMusica) {
  botaoMusica.addEventListener("click", async function() {

    if (musica.paused) {
      pausarPlaylist();

      try {
        await musica.play();
      } catch (erro) {
        console.error("Erro ao tocar Apocalypse:", erro);
        alert("Não foi possível tocar Apocalypse. Confira o arquivo musica.mp3.");
      }

    } else {
      musica.pause();
    }

    atualizarBotaoMusica();
  });

  musica.addEventListener("ended", atualizarBotaoMusica);
  musica.addEventListener("pause", atualizarBotaoMusica);
  musica.addEventListener("play", atualizarBotaoMusica);
}


// BOTÕES DA PLAYLIST
botoesPlaylist.forEach((botao) => {
  const audio = document.getElementById(botao.dataset.audio);

  if (!audio) return;

  botao.addEventListener("click", async function() {

    // Se a música selecionada já estiver tocando, pausa.
    if (!audio.paused) {
      audio.pause();
      return;
    }

    // Pausa todas as outras músicas.
    pausarPlaylist();

    // Pausa Apocalypse.
    if (musica && !musica.paused) {
      musica.pause();
    }

    try {
      await audio.play();
    } catch (erro) {
      console.error("Erro ao tocar música da playlist:", erro);
      alert("Não foi possível tocar essa música. Confira o arquivo MP3.");
    }

    atualizarBotoesPlaylist();
    atualizarBotaoMusica();
  });

  audio.addEventListener("play", atualizarBotoesPlaylist);
  audio.addEventListener("pause", atualizarBotoesPlaylist);
  audio.addEventListener("ended", atualizarBotoesPlaylist);
});


// CORAÇÕES FLUTUANTES ♡
function criarFlutuantes() {
  const elemento = document.createElement("span");

  elemento.classList.add("flutuante");
  elemento.textContent = "♥";

  elemento.style.left = Math.random() * 100 + "vw";
  elemento.style.fontSize = (12 + Math.random() * 15) + "px";
  elemento.style.animationDuration = (7 + Math.random() * 6) + "s";

  document.body.appendChild(elemento);

  setTimeout(() => elemento.remove(), 14000);
}

setInterval(criarFlutuantes, 700);
