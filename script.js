/*
SOUZA AUTOCAR
Controle da campanha promocional (até 20/12) e simulador de orçamento para WhatsApp
*/

// Configurações principais (fáceis de editar no futuro)
const TELEFONE_WHATSAPP = "5511991601871";
const DATA_FIM_PROMOCAO = new Date("2026-12-20T23:59:59");

// Tabela oficial do flyer Souza Autocar
const TABELA_PRECOS = {
    "Ducha": {
        "Hatch": 30,
        "Sedan": 35,
        "Picape": 45,
        "SUV": 55
    },
    "Limpeza Completa": {
        "Hatch": 45,
        "Sedan": 55,
        "Picape": 65,
        "SUV": 75
    }
};

// Elementos da página
const bannerPromo = document.getElementById("banner-promo");
const tagHero = document.getElementById("tag-hero");
const subtituloServicos = document.getElementById("subtitulo-servicos");
const avisoPromoOrcamento = document.getElementById("aviso-promo-orcamento");

const selectPorte = document.getElementById("porte-veiculo");
const selectServico = document.getElementById("tipo-servico");
const inputModelo = document.getElementById("modelo-carro");
const inputDia = document.getElementById("preferencia-dia");
const valorEstimadoEl = document.getElementById("valor-estimado");
const formOrcamento = document.getElementById("form-orcamento");
const botoesSelecionar = document.querySelectorAll(".btn-selecionar");

// 1. Verifica se a promoção de Dezembro ainda está ativa (até 20/12/2026)
function verificarVigenciaPromocao() {
    const hoje = new Date();
    const promoAtiva = hoje <= DATA_FIM_PROMOCAO;

    if (!promoAtiva) {
        if (bannerPromo) bannerPromo.style.display = "none";
        if (tagHero) tagHero.textContent = "ESTÉTICA AUTOMOTIVA EM COTIA - SP";
        if (subtituloServicos) subtituloServicos.textContent = "TABELA DE SERVIÇOS";
        if (avisoPromoOrcamento) {
            avisoPromoOrcamento.textContent = "*Valor inicial sujeito à avaliação do estado do veículo.";
        }

        document.querySelectorAll(".promo-only").forEach((selo) => {
            selo.style.display = "none";
        });
    }

    return promoAtiva;
}

// 2. Atualiza o valor estimado na tela conforme o porte e serviço
function atualizarEstimativa() {
    const porte = selectPorte.value;
    const servico = selectServico.value;

    if (TABELA_PRECOS[servico] && TABELA_PRECOS[servico][porte]) {
        const valor = TABELA_PRECOS[servico][porte];
        valorEstimadoEl.textContent = `A partir de R$ ${valor.toFixed(2).replace(".", ",")}`;
    } else {
        valorEstimadoEl.textContent = "Sob consulta";
    }
}

// 3. Botões dos cards ("Escolher Ducha" / "Escolher Limpeza Completa")
botoesSelecionar.forEach((botao) => {
    botao.addEventListener("click", () => {
        const servicoEscolhido = botao.getAttribute("data-servico");
        selectServico.value = servicoEscolhido;
        atualizarEstimativa();

        document.getElementById("orcamento").scrollIntoView({ behavior: "smooth" });
    });
});

selectPorte.addEventListener("change", atualizarEstimativa);
selectServico.addEventListener("change", atualizarEstimativa);

// 4. Monta a mensagem e abre o WhatsApp do Wilian Henrique
formOrcamento.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const promoAtiva = verificarVigenciaPromocao();
    const porte = selectPorte.value;
    const servico = selectServico.value;
    const modelo = inputModelo.value.trim();
    const dia = inputDia.value.trim();

    let textoValor = "Sob consulta";
    if (TABELA_PRECOS[servico] && TABELA_PRECOS[servico][porte]) {
        textoValor = `a partir de R$ ${TABELA_PRECOS[servico][porte]},00`;
    }

    let mensagem = `Olá, Wilian! Vim pelo site da *Souza Autocar* e gostaria de solicitar um orçamento:\n\n`;
    mensagem += `• *Veículo:* ${porte}${modelo ? ` (${modelo})` : ""}\n`;
    mensagem += `• *Serviço:* ${servico}\n`;
    mensagem += `• *Valor de referência:* ${textoValor}\n`;

    if (dia) {
        mensagem += `• *Preferência de dia/horário:* ${dia}\n`;
    }

    if (promoAtiva && servico !== "Outro / Avaliação") {
        mensagem += `\n_(Referente à condição especial válida até 20/12)_`;
    }

    const urlWhatsApp = `https://wa.me/${TELEFONE_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWhatsApp, "_blank");
});

// Inicializa ao carregar a página
verificarVigenciaPromocao();
atualizarEstimativa();