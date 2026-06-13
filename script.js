/*
 * =========================================================
 * script.js — Mochila Arcana de Valdrik
 * Curso: Desenvolvimento Web Front-End — SENAI
 * Componente: Manipulação de Objetos, Arrays, Eventos e Circuitos Lógicos
 * Autores: [Nomes do grupo]
 * =========================================================
 */

/* ──────────────────────────────────────────────────────────
 * Requisito 1.1 / 1.2 / 1.3 — Classe Item
 * ────────────────────────────────────────────────────────── */
class Item {
  constructor(id, nome, preco, categoria, quantidade, imagem) {
    this.id         = id;
    this.nome       = nome;
    this.preco      = preco;
    this.categoria  = categoria;
    this.quantidade = quantidade;
    this.imagem     = imagem;
  }

  // Req. 1.3 — Método que calcula o subtotal do item
  calcularSubtotal() {
    return this.preco * this.quantidade;
  }
}

/* ──────────────────────────────────────────────────────────
 * Requisito 1.4 — Inventário inicial (array imutável)
 * ────────────────────────────────────────────────────────── */
const inventarioOriginal = [
  new Item(1, "Espada de Aço Valiriano", 500, "Armas",  1,  "2.jpg"),
  new Item(2, "Escudo de Carvalho",      180, "Armaduras", 4, "3.jpg"),
  new Item(3, "Poção de Cura Maior",      50, "Poções", 10, "4.jpg"),
  new Item(4, "Elixir de Mana Azul",      75, "Poções",  2, "5.jpg"),
];

/* ──────────────────────────────────────────────────────────
 * Estado interno da aplicação
 * ────────────────────────────────────────────────────────── */
// Cópia de trabalho — permite desconto sem corromper o original
let mochilaExibicao = inventarioOriginal.map(item => Object.assign(new Item(), item));

// Largura atual da janela (atualizada pelo onresize — Req. 2.3)
let larguraAtual = window.innerWidth;

// Contador de IDs para novos itens adicionados via formulário
let proximoId = inventarioOriginal.length + 1;

/* ──────────────────────────────────────────────────────────
 * Referências DOM
 * ────────────────────────────────────────────────────────── */
const containerMochila = document.getElementById("containerMochila");
const areaResultado    = document.getElementById("areaResultado");
const infoDimensoes    = document.getElementById("infoDimensoes");
const formCompra       = document.getElementById("formCompra");

const btnDesconto      = document.getElementById("btnDesconto");
const btnFiltrarPocoes = document.getElementById("btnFiltrarPocoes");
const btnMostrarTodos  = document.getElementById("btnMostrarTodos");
const btnContarOuro    = document.getElementById("btnContarOuro");

/* ──────────────────────────────────────────────────────────
 * Requisito 3.1 — Função de renderização com .forEach()
 * ────────────────────────────────────────────────────────── */
function desenharMochilaNaTela(listaItens) {
  // Limpa o container antes de redesenhar
  containerMochila.innerHTML = "";

  listaItens.forEach(item => {
    // Req. 4.1 — Verificação condicional para estado crítico
    const ehCritico = item.quantidade < 3;

    // Req. 4.2 — Operador ternário decide se exibe a tag "ACABANDO!"
    const tagPerigo = ehCritico
      ? `<span class="tag-perigo">ACABANDO!</span>`
      : "";

    // Monta o bloco de imagem (placeholder se não houver arquivo)
    const blocoImagem = item.imagem
      ? `<div class="card-img-wrapper">
           <img src="${item.imagem}" alt="${item.nome}" />
         </div>`
      : `<div class="card-img-wrapper">
           <span class="card-img-placeholder">⚔️</span>
         </div>`;

    // Cria o elemento do card dinamicamente
    const card = document.createElement("div");
    card.className = "card-item";

    // Req. 4.1 — Injeta a classe .critico se quantidade < 3
    if (ehCritico) {
      card.classList.add("critico");
    }

    card.innerHTML = `
      ${tagPerigo}
      ${blocoImagem}
      <div class="card-body">
        <p class="card-nome">${item.nome}</p>
        <p class="card-categoria">${item.categoria}</p>
        <p class="card-preco">${item.preco} <span>ouro/un.</span></p>
        <p class="card-qtd">Qtd: ${item.quantidade}</p>
        <p class="card-subtotal">Subtotal: ${item.calcularSubtotal()} ouro</p>
      </div>
    `;

    containerMochila.appendChild(card);
  });
}

/* ──────────────────────────────────────────────────────────
 * Função utilitária — exibe mensagem na área de resultado
 * ────────────────────────────────────────────────────────── */
function exibirResultado(mensagem, tipo) {
  areaResultado.textContent = mensagem;
  areaResultado.className   = "";

  if (tipo === "ouro")  areaResultado.classList.add("resultado-ouro");
  if (tipo === "erro")  areaResultado.classList.add("resultado-erro");
}

/* ──────────────────────────────────────────────────────────
 * Requisito 2.3 — Sensor de janela (onresize)
 * ────────────────────────────────────────────────────────── */
window.onresize = function () {
  larguraAtual = window.innerWidth;
  infoDimensoes.textContent =
    `🖥️ Janela: ${window.innerWidth}px × ${window.innerHeight}px`;
};

/* ──────────────────────────────────────────────────────────
 * Requisito 3.2 — Pechincha Arcana (.map())
 * Aplica 10% de desconto sem corromper mochilaExibicao
 * ────────────────────────────────────────────────────────── */
btnDesconto.addEventListener("click", function () {
  // .map() gera um NOVO array com preços reduzidos
  mochilaExibicao = mochilaExibicao.map(item => {
    const novoItem = Object.assign(new Item(), item);
    novoItem.preco = parseFloat((item.preco * 0.9).toFixed(2));
    return novoItem;
  });

  exibirResultado("✨ Feitiço aplicado! Todos os itens receberam 10% de desconto.", "ouro");
  desenharMochilaNaTela(mochilaExibicao);
});

/* ──────────────────────────────────────────────────────────
 * Requisito 3.3 — Visão Alquímica (.filter())
 * Exibe apenas itens da categoria "Poções"
 * ────────────────────────────────────────────────────────── */
btnFiltrarPocoes.addEventListener("click", function () {
  const apenasPocoes = mochilaExibicao.filter(item => item.categoria === "Poções");
  exibirResultado(`🧪 Filtro ativo: exibindo ${apenasPocoes.length} poção(ões).`, "");
  desenharMochilaNaTela(apenasPocoes);
});

/* Botão para restaurar a exibição completa */
btnMostrarTodos.addEventListener("click", function () {
  areaResultado.textContent = "";
  areaResultado.className   = "";
  desenharMochilaNaTela(mochilaExibicao);
});

/* ──────────────────────────────────────────────────────────
 * Requisito 4.3 / 4.4 — Contar Ouro (for clássico + &&)
 * ────────────────────────────────────────────────────────── */
btnContarOuro.addEventListener("click", function () {
  // Req. 4.4 — Trava lógica composta: itens E largura > 480px
  if (mochilaExibicao.length > 0 && larguraAtual > 480) {
    let totalOuro = 0;

    // Req. 4.3 — Loop clássico obrigatório com +=
    for (let i = 0; i < mochilaExibicao.length; i++) {
      totalOuro += mochilaExibicao[i].calcularSubtotal();
    }

    exibirResultado(`💰 Valor total transportado: ${totalOuro} peças de ouro!`, "ouro");
  } else {
    // Desvio de fluxo para estado de erro (Req. 4.4)
    exibirResultado("Erro: Tela muito pequena para abrir o baú!", "erro");
  }
});

/* ──────────────────────────────────────────────────────────
 * Requisito 2.1 — Formulário "Comprar e Guardar"
 * Usa addEventListener("submit") + preventDefault()
 * ────────────────────────────────────────────────────────── */
formCompra.addEventListener("submit", function (evento) {
  // Bloqueia o reload padrão da página
  evento.preventDefault();

  const inputNome       = document.getElementById("inputNome");
  const inputPreco      = document.getElementById("inputPreco");
  const inputCategoria  = document.getElementById("inputCategoria");
  const inputQuantidade = document.getElementById("inputQuantidade");
  const inputImagem     = document.getElementById("inputImagem");

  // Req. 2.2 — Sanitização e tipagem explícita com Number()
  const nomeValor       = inputNome.value.trim();
  const precoValor      = Number(inputPreco.value);
  const categoriaValor  = inputCategoria.value.trim();
  const quantidadeValor = Number(inputQuantidade.value);
  const imagemValor     = inputImagem.value.trim() || "";

  // Validação básica dos campos obrigatórios
  if (!nomeValor || !categoriaValor || precoValor <= 0 || quantidadeValor < 1) {
    exibirResultado("⚠️ Preencha todos os campos corretamente antes de guardar.", "erro");
    return;
  }

  // Cria novo Item e adiciona à mochila
  const novoItem = new Item(proximoId++, nomeValor, precoValor, categoriaValor, quantidadeValor, imagemValor);
  mochilaExibicao.push(novoItem);

  // Feedback e redesenho
  exibirResultado(`⚔️ "${nomeValor}" guardado na mochila com sucesso!`, "ouro");
  desenharMochilaNaTela(mochilaExibicao);

  // Limpa o formulário
  formCompra.reset();
});

/* ──────────────────────────────────────────────────────────
 * Inicialização — executa ao carregar a página
 * ────────────────────────────────────────────────────────── */
(function inicializar() {
  // Exibe as dimensões iniciais da janela
  infoDimensoes.textContent =
    `🖥️ Janela: ${window.innerWidth}px × ${window.innerHeight}px`;

  // Renderiza o inventário inicial na tela
  desenharMochilaNaTela(mochilaExibicao);
})();
