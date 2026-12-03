
/* =================================
   1. FUNÇÕES AUXILIARES
================================= */

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarResultado(elemento, mensagem, erro = false) {
    elemento.textContent = mensagem;
    elemento.style.borderLeftColor = erro ? "#ef4444" : "#38bdf8";
}


/* =================================
   2. CALCULADORA DE DESCONTOS
================================= */

function calcularDesconto(preco, desconto) {
    const economia = preco * desconto / 100;
    const precoFinal = preco - economia;

    return {
        economia: economia,
        precoFinal: precoFinal
    };
}

document.getElementById("formDesconto").addEventListener("submit", function(event) {
    event.preventDefault();

    const preco = Number(document.getElementById("preco").value);
    const desconto = Number(document.getElementById("desconto").value);

    const resultado = document.getElementById("resultadoDesconto");

    if (!Number.isFinite(preco) || preco <= 0) {
        mostrarResultado(resultado, "Digite um preço válido!", true);
        return;
    }

    if (!Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
        mostrarResultado(resultado, "Digite um desconto entre 0 e 100%!", true);
        return;
    }

    const calculo = calcularDesconto(preco, desconto);

    mostrarResultado(
        resultado,
        "Preço original: " + formatarMoeda(preco) +
        "\nDesconto: " + desconto + "%" +
        "\nEconomia: " + formatarMoeda(calculo.economia) +
        "\nPreço final: " + formatarMoeda(calculo.precoFinal)
    );

    resultado.style.whiteSpace = "pre-line";
});


/* =================================
   3. CALCULADORA DE PARCELAS
================================= */

function calcularParcelas(valor, quantidade) {
    return valor / quantidade;
}

document.getElementById("formParcelas").addEventListener("submit", function(event) {
    event.preventDefault();

    const valor = Number(document.getElementById("valorCompra").value);
    const quantidade = Number(document.getElementById("quantidadeParcelas").value);

    const resultado = document.getElementById("resultadoParcelas");

    if (!Number.isFinite(valor) || valor <= 0) {
        mostrarResultado(resultado, "Digite um valor válido!", true);
        return;
    }

    if (
        !Number.isInteger(quantidade) ||
        quantidade <= 0
    ) {
        mostrarResultado(resultado, "Digite uma quantidade válida de parcelas!", true);
        return;
    }

    const valorParcela = calcularParcelas(valor, quantidade);

    mostrarResultado(
        resultado,
        "Valor total: " + formatarMoeda(valor) +
        "\nQuantidade de parcelas: " + quantidade +
        "\nValor de cada parcela: " + formatarMoeda(valorParcela)
    );

    resultado.style.whiteSpace = "pre-line";
});


/* =================================
   4. SIMULADOR DE INVESTIMENTOS
================================= */

function simularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporte;
    }

    const totalInvestido = inicial + (aporte * meses);
    const rendimento = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: rendimento
    };
}

document.getElementById("formInvestimento").addEventListener("submit", function(event) {
    event.preventDefault();

    const inicial = Number(document.getElementById("valorInicial").value);
    const aporte = Number(document.getElementById("aporteMensal").value);
    const taxa = Number(document.getElementById("taxaMensal").value);
    const meses = Number(document.getElementById("meses").value);

    const resultado = document.getElementById("resultadoInvestimento");

    if (
        !Number.isFinite(inicial) || inicial < 0 ||
        !Number.isFinite(aporte) || aporte < 0
    ) {
        mostrarResultado(resultado, "Informe valores iniciais e aportes válidos!", true);
        return;
    }

    if (!Number.isFinite(taxa) || taxa < 0) {
        mostrarResultado(resultado, "Digite uma taxa válida!", true);
        return;
    }

    if (!Number.isInteger(meses) || meses <= 0) {
        mostrarResultado(resultado, "Digite um período válido em meses!", true);
        return;
    }

    const calculo = simularInvestimento(inicial, aporte, taxa, meses);

    mostrarResultado(
        resultado,
        "Total investido: " + formatarMoeda(calculo.totalInvestido) +
        "\nRendimento: " + formatarMoeda(calculo.rendimento) +
        "\nSaldo final: " + formatarMoeda(calculo.saldoFinal)
    );

    resultado.style.whiteSpace = "pre-line";
});


/* =================================
   5. DIVISOR DE DESPESAS
================================= */

// Array que armazena as despesas
const despesas = [];

function calcularTotalDespesas(lista) {
    let total = 0;

    for (let i = 0; i < lista.length; i++) {
        total += lista[i].valor;
    }

    return total;
}


// Atualiza a lista e os resultados
function atualizarDespesas() {
    const lista = document.getElementById("listaDespesas");
    const resultado = document.getElementById("resultadoDespesas");
    const pessoas = Number(document.getElementById("pessoas").value);

    lista.innerHTML = "";

    // Mostra cada despesa cadastrada
    for (let i = 0; i < despesas.length; i++) {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent =
            despesas[i].descricao + " - " +
            formatarMoeda(despesas[i].valor);

        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = "Remover";
        botao.setAttribute("aria-label", "Remover " + despesas[i].descricao);

        botao.addEventListener("click", function() {
            despesas.splice(i, 1);
            atualizarDespesas();
        });

        item.appendChild(texto);
        item.appendChild(botao);

        lista.appendChild(item);
    }

    // Calcula o total
    const total = calcularTotalDespesas(despesas);

    if (!Number.isInteger(pessoas) || pessoas <= 0) {
        mostrarResultado(resultado, "Informe uma quantidade válida de pessoas!", true);
        return;
    }

    if (despesas.length === 0) {
        mostrarResultado(resultado, "Adicione uma despesa para começar.");
        return;
    }

    const porPessoa = total / pessoas;

    mostrarResultado(
        resultado,
        "Total das despesas: " + formatarMoeda(total) +
        "\nQuantidade de pessoas: " + pessoas +
        "\nValor por pessoa: " + formatarMoeda(porPessoa)
    );

    resultado.style.whiteSpace = "pre-line";
}


// Adicionar uma nova despesa
document.getElementById("formDespesa").addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricaoDespesa").value.trim();
    const valor = Number(document.getElementById("valorDespesa").value);

    const resultado = document.getElementById("resultadoDespesas");

    if (descricao === "") {
        mostrarResultado(resultado, "Digite uma descrição válida!", true);
        return;
    }

    if (!Number.isFinite(valor) || valor <= 0) {
        mostrarResultado(resultado, "Digite um valor válido para a despesa!", true);
        return;
    }

    // Cria um objeto para representar a despesa
    despesas.push({
        descricao: descricao,
        valor: valor
    });

    // Limpa os campos
    document.getElementById("descricaoDespesa").value = "";
    document.getElementById("valorDespesa").value = "";

    atualizarDespesas();
});


// Atualizar a divisão quando mudar a quantidade de pessoas
document.getElementById("pessoas").addEventListener("input", function() {
    atualizarDespesas();
});


// Exibe o estado inicial
atualizarDespesas();
