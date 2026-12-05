const ofertas = [
  {
    imagem: "rosquinha-mabel.webp",
    categoria: "biscoitos",
    categoriaNome: "Biscoitos",
    titulo: "Rosquinha Mabel",
    descricao: "Sabores coco, chocolate e leite. Crocante e irresistível para qualquer hora.",
    desconto: "OFERTA",
    precoAntigo: "R$ 7,49",
    precoAtual: "R$ 5,99",
    destaque: true
  },
  {
    imagem: "panetone-difiore.webp",
    categoria: "panetones",
    categoriaNome: "Panetones",
    titulo: "Panetone Di Fiore",
    descricao: "Massa fofinha com frutas cristalizadas ou gotas de chocolate.",
    desconto: "IMPERDÍVEL",
    precoAntigo: "R$ 14,90",
    precoAtual: "R$ 9,99",
    destaque: true
  },
  {
    imagem: "piraque-diversos.png",
    categoria: "biscoitos",
    categoriaNome: "Biscoitos",
    titulo: "Piraquê Diversos (Leve 3)",
    descricao: "Leite Maltado, Goiabinha, Presunto, Queijo e mais. Leve 3 unidades!",
    desconto: "3 POR R$ 9,99",
    precoAntigo: "R$ 13,50",
    precoAtual: "R$ 9,99",
    destaque: true
  },
  {
    imagem: "chocolicia.webp",
    categoria: "chocolates",
    categoriaNome: "Chocolates & Biscoitos",
    titulo: "Chocolícia",
    descricao: "Biscoito crocante com gotas de chocolate e recheio cremoso.",
    desconto: "OFERTA",
    precoAntigo: "R$ 7,99",
    precoAtual: "R$ 5,99",
    destaque: true
  }
];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function criarCardOferta(item) {
  const card = document.createElement("article");
  card.className = "card-oferta";

  card.innerHTML = `
    <span class="tag-desconto">${item.desconto}</span>
    <div>
      <div class="produto-midia">
        <img src="${item.imagem}" alt="${item.titulo}" onerror="this.outerHTML='<span class=\\'sem-foto-texto\\'>Imagem do Produto</span>'">
      </div>
      <span class="categoria-label">${item.categoriaNome}</span>
      <h3>${item.titulo}</h3>
      <p class="desc-produto">${item.descricao}</p>
    </div>
    <div class="preco-box">
      <span class="preco-antigo">${item.precoAntigo}</span>
      <span class="preco-atual">${item.precoAtual}</span>
    </div>
  `;

  return card;
}

const gridDestaque = document.getElementById("grid-ofertas-destaque");
if (gridDestaque) {
  ofertas
    .filter(item => item.destaque)
    .forEach(item => gridDestaque.appendChild(criarCardOferta(item)));
}

const gridCompleto = document.getElementById("grid-ofertas-completo");
const botoesCategoria = document.querySelectorAll(".btn-cat");

function renderizarCatalogo(categoria) {
  if (!gridCompleto) return;
  gridCompleto.innerHTML = "";

  const filtrados =
    categoria === "todos"
      ? ofertas
      : ofertas.filter(item => item.categoria === categoria);

  filtrados.forEach(item => gridCompleto.appendChild(criarCardOferta(item)));
}

if (gridCompleto) {
  renderizarCatalogo("todos");

  botoesCategoria.forEach(botao => {
    botao.addEventListener("click", () => {
      botoesCategoria.forEach(b => b.classList.remove("ativo"));
      botao.classList.add("ativo");
      renderizarCatalogo(botao.dataset.categoria);
    });
  });
}

const itensCestaDisponiveis = [
  { id: 1, imagem: "rosquinha-mabel.webp", nome: "Rosquinha Mabel", preco: 5.99 },
  { id: 2, imagem: "panetone-difiore.webp", nome: "Panetone Di Fiore", preco: 9.99 },
  { id: 3, imagem: "piraque-diversos.png", nome: "Piraquê Diversos (3 un.)", preco: 9.99 },
  { id: 4, imagem: "chocolicia.jpg", nome: "Chocolícia", preco: 5.99 }
];

const listaItensCesta = document.getElementById("lista-itens-cesta");
if (listaItensCesta) {
  const quantidades = {};
  itensCestaDisponiveis.forEach(item => (quantidades[item.id] = 0));

  let corLacoSelecionada = "Vermelho";

  const radiosTamanho = document.querySelectorAll('input[name="tamanho-cesta"]');
  const cardsTamanho = document.querySelectorAll(".card-tamanho");
  const botoesCor = document.querySelectorAll(".btn-cor");
  const selectPapel = document.getElementById("select-papel");
  const selectEstilo = document.getElementById("select-estilo");

  const resumoNomeBase = document.getElementById("resumo-nome-base");
  const resumoPrecoBase = document.getElementById("resumo-preco-base");
  const resumoLaco = document.getElementById("resumo-laco");
  const resumoPapel = document.getElementById("resumo-papel");
  const resumoEstilo = document.getElementById("resumo-estilo");
  const resumoItens = document.getElementById("resumo-itens");
  const resumoValorTotal = document.getElementById("resumo-valor-total");
  const btnFinalizarCesta = document.getElementById("btn-finalizar-cesta");
  const btnLimparCesta = document.getElementById("btn-limpar-cesta");
  const campoMensagemCartao = document.getElementById("mensagem-cartao");

  function obterBaseSelecionada() {
    const marcado = document.querySelector('input[name="tamanho-cesta"]:checked');
    return {
      nome: marcado.dataset.nome,
      preco: parseFloat(marcado.value)
    };
  }

  function atualizarResumoCesta() {
    const base = obterBaseSelecionada();
    resumoNomeBase.textContent = base.nome;
    resumoPrecoBase.textContent = formatarMoeda(base.preco);
    resumoLaco.textContent = corLacoSelecionada;
    resumoPapel.textContent = selectPapel.value;
    resumoEstilo.textContent = selectEstilo.value;

    resumoItens.innerHTML = "";
    let subtotalItens = 0;
    let temItens = false;

    itensCestaDisponiveis.forEach(item => {
      const qtd = quantidades[item.id];
      if (qtd > 0) {
        temItens = true;
        const totalItem = qtd * item.preco;
        subtotalItens += totalItem;

        const linha = document.createElement("div");
        linha.className = "resumo-linha-item";
        linha.innerHTML = `
          <span>${qtd}x ${item.nome}</span>
          <strong>${formatarMoeda(totalItem)}</strong>
        `;
        resumoItens.appendChild(linha);
      }
    });

    if (!temItens) {
      resumoItens.innerHTML = '<p class="resumo-vazio">Nenhum item adicionado ainda.</p>';
    }

    resumoValorTotal.textContent = formatarMoeda(base.preco + subtotalItens);
  }

  itensCestaDisponiveis.forEach(item => {
    const card = document.createElement("div");
    card.className = "item-cesta-card";
    card.innerHTML = `
      <div class="item-cesta-topo">
        <div class="item-cesta-thumb">
          <img src="${item.imagem}" alt="${item.nome}" onerror="this.style.display='none'">
        </div>
        <div>
          <h4>${item.nome}</h4>
          <strong>${formatarMoeda(item.preco)}</strong>
        </div>
      </div>
      <div class="controle-qtd">
        <button type="button" class="btn-qtd btn-menos" data-id="${item.id}">-</button>
        <span class="qtd-numero" id="qtd-${item.id}">0</span>
        <button type="button" class="btn-qtd btn-mais" data-id="${item.id}">+</button>
      </div>
    `;
    listaItensCesta.appendChild(card);
  });

  listaItensCesta.addEventListener("click", e => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains("btn-mais")) {
      quantidades[id]++;
    } else if (e.target.classList.contains("btn-menos") && quantidades[id] > 0) {
      quantidades[id]--;
    }

    document.getElementById(`qtd-${id}`).textContent = quantidades[id];
    atualizarResumoCesta();
  });

  radiosTamanho.forEach(radio => {
    radio.addEventListener("change", () => {
      cardsTamanho.forEach(c => c.classList.remove("ativo"));
      radio.closest(".card-tamanho").classList.add("ativo");
      atualizarResumoCesta();
    });
  });

  botoesCor.forEach(botao => {
    botao.addEventListener("click", () => {
      botoesCor.forEach(b => b.classList.remove("ativo"));
      botao.classList.add("ativo");
      corLacoSelecionada = botao.dataset.cor;
      atualizarResumoCesta();
    });
  });

  selectPapel.addEventListener("change", atualizarResumoCesta);
  selectEstilo.addEventListener("change", atualizarResumoCesta);

  btnLimparCesta.addEventListener("click", () => {
    itensCestaDisponiveis.forEach(item => {
      quantidades[item.id] = 0;
      document.getElementById(`qtd-${item.id}`).textContent = "0";
    });
    campoMensagemCartao.value = "";
    atualizarResumoCesta();
  });

  btnFinalizarCesta.addEventListener("click", () => {
    const base = obterBaseSelecionada();
    let texto = `Olá! Gostaria de encomendar uma cesta na Cia do Biscoito:\n\n`;
    texto += `- Tamanho: ${base.nome} (${formatarMoeda(base.preco)})\n`;
    texto += `- Cor do Laço: ${corLacoSelecionada}\n`;
    texto += `- Papel: ${selectPapel.value}\n`;
    texto += `- Estilo: ${selectEstilo.value}\n\n`;
    texto += `Itens escolhidos:\n`;

    itensCestaDisponiveis.forEach(item => {
      if (quantidades[item.id] > 0) {
        texto += `- ${quantidades[item.id]}x ${item.nome}\n`;
      }
    });

    if (campoMensagemCartao.value.trim()) {
      texto += `\nCartão: "${campoMensagemCartao.value.trim()}"\n`;
    }

    texto += `\nTotal estimado: ${resumoValorTotal.textContent}`;

    const url = `https://wa.me/5521999999999?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  });

  atualizarResumoCesta();
}

const formContato = document.getElementById("form-contato");
if (formContato) {
  formContato.addEventListener("submit", e => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Nossa equipe da unidade Centro entrará em contato.");
    formContato.reset();
  });
}