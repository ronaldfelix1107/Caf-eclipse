// =================================
// MENU DE NAVEGAÇÃO PARA CELULAR
// =================================

const botaoMenu = document.querySelector(".nav-menu");
const menuPrincipal = document.querySelector("#menu-principal");

if (botaoMenu && menuPrincipal) {

    botaoMenu.addEventListener("click", () => {

        const menuAberto =
            botaoMenu.getAttribute("aria-expanded") === "true";

        botaoMenu.setAttribute("aria-expanded", String(!menuAberto));

        botaoMenu.setAttribute(
            "aria-label",
            menuAberto ? "Abrir menu" : "Fechar menu"
        );

        menuPrincipal.classList.toggle("aberto");

    });

    // FECHAR MENU AO CLICAR EM UM LINK

    const linksMenu = menuPrincipal.querySelectorAll("a");

    linksMenu.forEach((link) => {

        link.addEventListener("click", () => {

            menuPrincipal.classList.remove("aberto");

            botaoMenu.setAttribute("aria-expanded", "false");

            botaoMenu.setAttribute("aria-label", "Abrir menu");

        });

    });

    // FECHAR MENU AO PRESSIONAR ESC

    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape") {

            menuPrincipal.classList.remove("aberto");

            botaoMenu.setAttribute("aria-expanded", "false");

            botaoMenu.setAttribute("aria-label", "Abrir menu");

            botaoMenu.focus();

        }

    });

}


// =================================
// FORMULÁRIO DE CONTATO
// =================================

const formularioContato = document.querySelector("#formulario-contato");

if (formularioContato) {

    formularioContato.addEventListener("submit", (evento) => {

        evento.preventDefault();

        const dados = new FormData(formularioContato);

        const nome = (dados.get("nome") || "").trim();
        const email = (dados.get("email") || "").trim();
        const assunto = dados.get("assunto") || "";
        const mensagem = (dados.get("mensagem") || "").trim();

        const destinatario = formularioContato.dataset.email;

        const statusContato = document.querySelector("#status-contato");

        const assuntoEmail = `Contato pelo site - ${assunto}`;

        const corpoEmail =
            `Nome: ${nome}\n` +
            `E-mail: ${email}\n` +
            `Assunto: ${assunto}\n\n` +
            `Mensagem:\n${mensagem}`;

        const linkEmail =
            `mailto:${destinatario}` +
            `?subject=${encodeURIComponent(assuntoEmail)}` +
            `&body=${encodeURIComponent(corpoEmail)}`;

        if (statusContato) {

            statusContato.textContent =
                "Abrindo seu aplicativo de e-mail para concluir o envio...";

        }

        window.location.href = linkEmail;

    });

}


// =================================
// ATUALIZAÇÃO AUTOMÁTICA DO ANO
// =================================

const elementoAno = document.querySelector("#ano");

if (elementoAno) {

    elementoAno.textContent = new Date().getFullYear();

}

// ==========================================
// FORMULÁRIO DE CADASTRO
// ==========================================

const formularioCadastro = document.querySelector(
    "#formulario-cadastro"
);

if (formularioCadastro) {

    const nomeCadastro = document.querySelector(
        "#nome-cadastro"
    );

    const senhaCadastro = document.querySelector(
        "#senha-cadastro"
    );

    const confirmarSenha = document.querySelector(
        "#confirmar-senha"
    );

    const statusCadastro = document.querySelector(
        "#cadastro-status"
    );


    // VERIFICAR O ENVIO DO FORMULÁRIO

    formularioCadastro.addEventListener("submit", (evento) => {

        // IMPEDIR O ENVIO REAL DO FORMULÁRIO

        evento.preventDefault();


        // VERIFICAR O NOME

        if (nomeCadastro.value.trim().length < 3) {

            statusCadastro.className = "cadastro-status erro";

            statusCadastro.textContent =
                "Digite seu nome completo corretamente.";

            nomeCadastro.focus();

            return;

        }


        // VERIFICAR SE AS SENHAS SÃO IGUAIS

        if (senhaCadastro.value !== confirmarSenha.value) {

            statusCadastro.className = "cadastro-status erro";

            statusCadastro.textContent =
                "As senhas não coincidem. Confira os dois campos.";

            confirmarSenha.focus();

            return;

        }


        // CADASTRO DEMONSTRATIVO CONCLUÍDO

        statusCadastro.className = "cadastro-status sucesso";

        statusCadastro.textContent =
            "Validação concluída! Este é um cadastro demonstrativo: nenhuma conta foi criada e nenhum dado foi enviado ou armazenado.";


        // LIMPAR OS CAMPOS

        formularioCadastro.reset();

    });


    // LIMPAR MENSAGEM QUANDO O USUÁRIO ALTERAR OS CAMPOS

    formularioCadastro.addEventListener("input", () => {

        statusCadastro.className = "cadastro-status";

        statusCadastro.textContent = "";

    });

}


// =================================
// CONTADOR DO CARRINHO NO MENU
// =================================

function atualizarContador() {

    const link = document.querySelector('.nav a[href="carrinho.html"]');

    if (!link) {
        return;
    }

    let total = 0;

    try {

        const itens = JSON.parse(localStorage.getItem("cafeEclipseCarrinho") || "[]");

        if (Array.isArray(itens)) {
            total = itens.reduce((soma, item) => soma + (Number(item.quantidade) || 0), 0);
        }

    } catch (erro) {

        total = 0;

    }

    let selo = link.querySelector(".contador-carrinho");

    if (!selo) {

        selo = document.createElement("span");

        selo.className = "contador-carrinho";

        link.appendChild(selo);

    }

    selo.textContent = total;

    selo.hidden = total === 0;

    link.setAttribute("aria-label", total ? `Carrinho, ${total} itens` : "Carrinho");

}

atualizarContador();

// =================================
// CABEÇALHO COM SOMBRA AO ROLAR
// =================================

const cabecalho = document.querySelector(".header");

if (cabecalho) {

    const marcarRolagem = () => {
        cabecalho.classList.toggle("rolado", window.scrollY > 8);
    };

    marcarRolagem();

    window.addEventListener("scroll", marcarRolagem, { passive: true });

}