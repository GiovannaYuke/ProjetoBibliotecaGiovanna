
import { animate } from 'animejs';

const itens = [
  {
    titulo: "Refresh",
    descricao: "Ícone em SVG",
    tipo: "Rotação",
    icone: "assets/refresh.svg",
    alt: "Ícone de atualização",
    classe: "icone-refresh",
    animacao: "rotacao"
  },
  {
    titulo: "WhatsApp",
    descricao: "Ícone em PNG",
    tipo: "Pulsar",
    icone: "assets/whatsapp.png",
    alt: "Ícone do WhatsApp",
    classe: "icone-whatsapp",
    animacao: "pulsar"
  },
  {
    titulo: "Notificações",
    descricao: "Ícone do Flaticon usando CSS (fi fi-ss-bell)",
    tipo: "Chacoalhar",
    alt: "Ícone de sino",
    classe: "icone-sino",
    animacao: "chacoalhar"
  }
];

let indiceAtual = 0;
let animandoTroca = false;
let animacaoIcone = null;
let elementoIconeAtual = null;

const conteudo = document.getElementById("conteudo");
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const numero = document.getElementById("numero");
const tipoAnimacao = document.getElementById("tipo-animacao");
const indicadores = document.querySelectorAll(".indicador");
const areaIcone = document.getElementById("icone-fundo");

function prepararIcone(item) {
  // Encerra a animação anterior e restaura os estilos.
  if (animacaoIcone) {
    animacaoIcone.revert();
    animacaoIcone = null;
  }

  areaIcone.innerHTML = "";

  let novoIcone;

  if (item.animacao === "chacoalhar") {
    // O sino é criado pela classe do Flaticon.
    novoIcone = document.createElement("i");
    novoIcone.className = `fi fi-ss-bell icone ${item.classe}`;
    novoIcone.setAttribute("role", "img");
    novoIcone.setAttribute("aria-label", item.alt);
  } else {
    // Refresh usa SVG e WhatsApp usa PNG.
    novoIcone = document.createElement("img");
    novoIcone.src = item.icone;
    novoIcone.alt = item.alt;
    novoIcone.className = `icone ${item.classe}`;
  }

  areaIcone.appendChild(novoIcone);
  elementoIconeAtual = novoIcone;
}

function executarAnimacao(item) {
  const alvo = elementoIconeAtual;

  if (!alvo) return;

  if (item.animacao === "rotacao") {
    // Uma volta completa: 360 graus.
    animacaoIcone = animate(alvo, {
      rotate: "1turn",
      duration: 850,
      ease: "inOutSine"
    });
  }

  else if (item.animacao === "pulsar") {
    // Aumenta e diminui de tamanho.
    animacaoIcone = animate(alvo, {
      scale: [
        { to: 1.2, duration: 325 },
        { to: 1, duration: 325 }
      ],
      ease: "inOutSine",
      loop: 2
    });
  }

  else if (item.animacao === "chacoalhar") {
    // Inclina para os lados como um sino tocando.
    animacaoIcone = animate(alvo, {
      rotate: [
        { to: -16, duration: 100 },
        { to: 14, duration: 100 },
        { to: -12, duration: 100 },
        { to: 10, duration: 100 },
        { to: -6, duration: 100 },
        { to: 0, duration: 100 }
      ],
      ease: "inOutSine",
      loop: 1
    });
  }
}

function renderizarItem() {
  const item = itens[indiceAtual];

  titulo.textContent = item.titulo;
  descricao.textContent = item.descricao;
  tipoAnimacao.textContent = item.tipo;

  numero.textContent =
    `${String(indiceAtual + 1).padStart(2, "0")} / ${String(itens.length).padStart(2, "0")}`;

  indicadores.forEach((indicador, i) => {
    indicador.classList.toggle("ativo", i === indiceAtual);
  });

  prepararIcone(item);
  executarAnimacao(item);
}

function mudarItem(direcao) {
  if (animandoTroca) return;

  animandoTroca = true;

  conteudo.classList.add(
    direcao === 1 ? "saindo-esquerda" : "saindo-direita"
  );

  window.setTimeout(() => {
    indiceAtual =
      (indiceAtual + direcao + itens.length) % itens.length;

    conteudo.classList.remove(
      "saindo-esquerda",
      "saindo-direita"
    );

    renderizarItem();
    animandoTroca = false;
  }, 220);
}

// Eventos das setas.
document.getElementById("anterior").addEventListener("click", () => {
  mudarItem(-1);
});

document.getElementById("proximo").addEventListener("click", () => {
  mudarItem(1);
});

// Carrega o primeiro item.
renderizarItem();
