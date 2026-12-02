// ==========================================
// CONFIGURAÇÕES DO CARRINHO
// ==========================================

const CHAVE_CARRINHO = "cafeEclipseCarrinho";

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});


// ==========================================
// OBTER OS PRODUTOS SALVOS
// ==========================================

function obterCarrinho() {

    try {

        const produtos = JSON.parse(
            localStorage.getItem(CHAVE_CARRINHO) || "[]"
        );

        return Array.isArray(produtos) ? produtos : [];

    } catch (erro) {

        console.error("Erro ao carregar o carrinho:", erro);

        return [];

    }

}


// ==========================================
// SALVAR OS PRODUTOS
// ==========================================

function salvarCarrinho(produtos) {

    try {

        localStorage.setItem(
            CHAVE_CARRINHO,
            JSON.stringify(produtos)
        );

        if (typeof atualizarContador === "function") {
            atualizarContador();
        }


        return true;

    } catch (erro) {

        console.error("Erro ao salvar o carrinho:", erro);

        alert("Não foi possível salvar os produtos no carrinho.");

        return false;

    }

}


// ==========================================
// FILTROS DAS CATEGORIAS DO CARDÁPIO
// ==========================================

const botoesFiltro = document.querySelectorAll(
    ".filtro[data-filter]"
);

const produtosCardapio = document.querySelectorAll(
    ".produtos .card[data-category]"
);

const avisoMenu = document.querySelector("#menu-conteudo");


botoesFiltro.forEach((botao) => {

    botao.addEventListener("click", () => {

        // IDENTIFICAR A CATEGORIA SELECIONADA

        const categoriaSelecionada = botao.dataset.filter.trim();


        // ATUALIZAR OS BOTÕES

        botoesFiltro.forEach((outroBotao) => {

            const selecionado = outroBotao === botao;

            outroBotao.classList.toggle(
                "ativado",
                selecionado
            );

            outroBotao.setAttribute(
                "aria-pressed",
                String(selecionado)
            );

        });


        // FILTRAR OS PRODUTOS

        produtosCardapio.forEach((produto) => {

            const categoriaProduto = produto.dataset.category;

            const mostrar =
                categoriaSelecionada === "todos" ||
                categoriaProduto === categoriaSelecionada;

            produto.hidden = !mostrar;

        });


        // ATUALIZAR A MENSAGEM

        if (avisoMenu) {

            if (categoriaSelecionada === "todos") {

                avisoMenu.textContent =
                    "Mostrando todos os produtos.";

            } else {

                avisoMenu.textContent =
                    `Mostrando: ${botao.textContent.trim()}.`;

            }

        }

    });

});


// ==========================================
// ADICIONAR PRODUTOS AO CARRINHO
// ==========================================

const botoesAdicionar = document.querySelectorAll(
    ".btn-adicionar"
);

botoesAdicionar.forEach((botao) => {

    botao.addEventListener("click", () => {

        // CAPTURAR AS INFORMAÇÕES DO PRODUTO

        const id = botao.dataset.id;

        const nome = botao.dataset.name;

        const preco = Number(botao.dataset.price);


        // ENCONTRAR O CARTÃO DO PRODUTO

        const cartaoProduto = botao.closest(".card");


        // PEGAR A IMAGEM ORIGINAL DO CARDÁPIO

        const imagem =
            cartaoProduto?.querySelector("img")?.getAttribute("src") ||
            botao.dataset.image ||
            "";


        // VERIFICAR SE OS DADOS SÃO VÁLIDOS

        if (
            !id ||
            !nome ||
            !botao.dataset.price ||
            !Number.isFinite(preco) ||
            preco <= 0
        ) {

            alert("Não foi possível adicionar esse produto.");

            return;

        }


        // BUSCAR O CARRINHO ATUAL

        const carrinho = obterCarrinho();


        // VERIFICAR SE O PRODUTO JÁ EXISTE

        const produtoExistente = carrinho.find(
            (produto) => produto.id === id
        );


        if (produtoExistente) {

            // AUMENTAR A QUANTIDADE

            produtoExistente.quantidade =
                (Number(produtoExistente.quantidade) || 0) + 1;

            // ATUALIZAR A IMAGEM CASO ESTEJA AUSENTE

            if (!produtoExistente.imagem) {

                produtoExistente.imagem = imagem;

            }

        } else {

            // ADICIONAR UM NOVO PRODUTO

            carrinho.push({

                id: id,

                nome: nome,

                preco: preco,

                imagem: imagem,

                quantidade: 1

            });

        }


        // SALVAR O CARRINHO

        const salvou = salvarCarrinho(carrinho);

        if (!salvou) {
            return;
        }


        // AVISAR QUE O PRODUTO FOI ADICIONADO

        mostrarAviso(`${nome} adicionado ao carrinho!`);

    });

});


// ==========================================
// ELEMENTOS DA PÁGINA DO CARRINHO
// ==========================================

const listaCarrinho = document.querySelector(
    "#itens-carrinho"
);

const elementoTotal = document.querySelector(
    "#total-carrinho"
);

const elementoQuantidade = document.querySelector(
    "#quantidade-total"
);

const botaoLimpar = document.querySelector(
    "#limpar-carrinho"
);

const botaoFinalizar = document.querySelector("#finalizar-pedido");

const statusPedido = document.querySelector("#status-pedido");


// ==========================================
// CRIAR BOTÕES DO CARRINHO
// ==========================================

function criarBotao(texto, acao, id, rotulo) {

    const botao = document.createElement("button");

    botao.type = "button";

    botao.textContent = texto;

    botao.dataset.acao = acao;

    botao.dataset.id = id;

    botao.setAttribute(
        "aria-label",
        rotulo
    );

    return botao;

}


// ==========================================
// MOSTRAR OS PRODUTOS NO CARRINHO
// ==========================================

function atualizarCarrinho() {

    // VERIFICAR SE ESTAMOS NA PÁGINA DO CARRINHO

    if (!listaCarrinho || !elementoTotal) {
        return;
    }


    const carrinho = obterCarrinho();

    listaCarrinho.replaceChildren();


    let total = 0;

    let quantidadeTotal = 0;


    // CALCULAR VALORES

    carrinho.forEach((produto) => {

        const preco = Number(produto.preco) || 0;

        const quantidade = Number(produto.quantidade) || 0;

        const subtotal = preco * quantidade;

        total += subtotal;

        quantidadeTotal += quantidade;

    });


    // ATUALIZAR O TOTAL E A QUANTIDADE

    elementoTotal.textContent =
        formatadorMoeda.format(total);

    if (elementoQuantidade) {

        elementoQuantidade.textContent = quantidadeTotal;

    }


    // VERIFICAR SE O CARRINHO ESTÁ VAZIO

    if (carrinho.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.className = "carrinho-vazio";

        mensagem.textContent =
            "Seu carrinho está vazio. Visite nosso cardápio e escolha seus favoritos!";

        listaCarrinho.appendChild(mensagem);

        if (botaoLimpar) {

            botaoLimpar.disabled = true;

        }

        if (botaoFinalizar) {

            botaoFinalizar.disabled = true;

        }

        return;

    }


    // EXIBIR CADA PRODUTO

    carrinho.forEach((produto) => {

        const preco = Number(produto.preco) || 0;

        const quantidade = Number(produto.quantidade) || 0;

        const subtotal = preco * quantidade;


        // CARTÃO DO PRODUTO

        const item = document.createElement("article");

        item.className = "item-carrinho";


        // ==================================
        // IMAGEM DO PRODUTO
        // ==================================

        if (produto.imagem) {

            const imagemProduto = document.createElement("img");

            imagemProduto.className = "imagem-item-carrinho";

            imagemProduto.src = produto.imagem;

            imagemProduto.alt = produto.nome;

            imagemProduto.loading = "lazy";

            // OCULTAR A IMAGEM SE O ARQUIVO NÃO FOR ENCONTRADO

            imagemProduto.onerror = () => {

                imagemProduto.remove();

                item.classList.add("sem-imagem");

            };

            item.appendChild(imagemProduto);

        }


        // ==================================
        // INFORMAÇÕES DO PRODUTO
        // ==================================

        const conteudo = document.createElement("div");

        conteudo.className = "item-carrinho-conteudo";


        // NOME

        const nome = document.createElement("h3");

        nome.textContent = produto.nome;


        // PREÇO UNITÁRIO

        const precoUnitario = document.createElement("p");

        precoUnitario.textContent =
            `Preço unitário: ${formatadorMoeda.format(preco)}`;


        // SUBTOTAL

        const subtotalTexto = document.createElement("strong");

        subtotalTexto.className = "subtotal-item";

        subtotalTexto.textContent =
            `Subtotal: ${formatadorMoeda.format(subtotal)}`;


        // ==================================
        // CONTROLES DO PRODUTO
        // ==================================

        const acoes = document.createElement("div");

        acoes.className = "item-carrinho-acoes";


        const controles = document.createElement("div");

        controles.className = "controles-quantidade";


        // BOTÃO DIMINUIR

        const diminuir = criarBotao(
            "−",
            "diminuir",
            produto.id,
            `Diminuir ${produto.nome}`
        );


        // QUANTIDADE ATUAL

        const numero = document.createElement("span");

        numero.textContent = quantidade;

        numero.className = "quantidade-produto";


        // BOTÃO AUMENTAR

        const aumentar = criarBotao(
            "+",
            "aumentar",
            produto.id,
            `Aumentar ${produto.nome}`
        );


        // BOTÃO REMOVER

        const remover = criarBotao(
            "Remover",
            "remover",
            produto.id,
            `Remover ${produto.nome}`
        );

        remover.className = "remover-item";


        // ORGANIZAR CONTROLES

        controles.append(
            diminuir,
            numero,
            aumentar
        );

        acoes.append(
            controles,
            remover
        );


        // ORGANIZAR INFORMAÇÕES

        conteudo.append(
            nome,
            precoUnitario,
            subtotalTexto,
            acoes
        );


        // MONTAR O CARTÃO COMPLETO

        item.appendChild(conteudo);

        listaCarrinho.appendChild(item);

    });


    // ATUALIZAR BOTÃO DE LIMPAR

    if (botaoLimpar) {

        botaoLimpar.disabled = false;

    }

    if (botaoFinalizar) {

        botaoFinalizar.disabled = false;

    }

}


// ==========================================
// AUMENTAR, DIMINUIR E REMOVER PRODUTOS
// ==========================================

if (listaCarrinho) {

    listaCarrinho.addEventListener("click", (evento) => {

        const alvo = evento.target;

        if (!(alvo instanceof Element)) {
            return;
        }


        const botao = alvo.closest(
            "button[data-acao]"
        );

        if (!botao) {
            return;
        }


        const carrinho = obterCarrinho();


        // IDENTIFICAR O PRODUTO

        const indice = carrinho.findIndex(
            (produto) => produto.id === botao.dataset.id
        );

        if (indice === -1) {
            return;
        }


        const acao = botao.dataset.acao;


        // AUMENTAR QUANTIDADE

        if (acao === "aumentar") {

            carrinho[indice].quantidade++;

        }


        // DIMINUIR QUANTIDADE

        else if (acao === "diminuir") {

            carrinho[indice].quantidade--;

            if (carrinho[indice].quantidade <= 0) {

                carrinho.splice(indice, 1);

            }

        }


        // REMOVER PRODUTO

        else if (acao === "remover") {

            carrinho.splice(indice, 1);

        } else {

            return;

        }


        // SALVAR E ATUALIZAR

        if (salvarCarrinho(carrinho)) {

            atualizarCarrinho();

        }

    });

}


// ==========================================
// ESVAZIAR TODO O CARRINHO
// ==========================================

if (botaoLimpar) {

    botaoLimpar.addEventListener("click", () => {

        if (salvarCarrinho([])) {

            atualizarCarrinho();

        }

    });

}


// ==========================================
// INICIALIZAR O CARRINHO
// ==========================================

atualizarCarrinho();


// ==========================================
// FINALIZAR PEDIDO (DEMONSTRAÇÃO)
// ==========================================

if (botaoFinalizar) {

    botaoFinalizar.addEventListener("click", () => {

        const carrinho = obterCarrinho();

        if (carrinho.length === 0) {
            return;
        }

        const total = carrinho.reduce(
            (soma, p) => soma + (Number(p.preco) || 0) * (Number(p.quantidade) || 0),
            0
        );

        if (salvarCarrinho([])) {

            atualizarCarrinho();

            if (statusPedido) {

                statusPedido.textContent =
                    `Pedido de ${formatadorMoeda.format(total)} realizado! Este é um pedido demonstrativo. Obrigado por visitar o Café Eclipse ☕`;

            }

        }

    });

}


// ==========================================
// AVISO AO ADICIONAR UM PRODUTO
// ==========================================

function mostrarAviso(texto) {

    let aviso = document.querySelector(".aviso-carrinho");

    if (!aviso) {

        aviso = document.createElement("div");

        aviso.className = "aviso-carrinho";

        aviso.setAttribute("role", "status");

        document.body.appendChild(aviso);

    }

    const link = document.createElement("a");

    link.href = "carrinho.html";

    link.textContent = "Ver carrinho →";

    aviso.replaceChildren(texto, link);

    aviso.classList.add("visivel");

    clearTimeout(aviso.temporizador);

    aviso.temporizador = setTimeout(() => aviso.classList.remove("visivel"), 3500);

}