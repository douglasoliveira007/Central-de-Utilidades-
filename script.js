
/* =================================
   1. CALCULADORA DE DESCONTOS
================================= */

function calcularDesconto(preco, desconto) {
    const economia = preco * desconto / 100;
    const precoFinal = preco - economia;

    return {
        economia: economia,
        precoFinal: precoFinal
    };
}

function iniciarCalculadoraDesconto() {
    const preco = Number(prompt("Digite o preço original do produto:"));

    if (isNaN(preco) || preco <= 0) {
        alert("Digite um preço válido!");
        return;
    }

    const desconto = Number(prompt("Digite o percentual de desconto:"));

    if (isNaN(desconto) || desconto < 0 || desconto > 100) {
        alert("Digite um desconto entre 0 e 100!");
        return;
    }

    const resultado = calcularDesconto(preco, desconto);

    alert(
        "RESULTADO DO DESCONTO\n\n" +
        "Preço original: R$ " + preco.toFixed(2) +
        "\nDesconto: " + desconto + "%" +
        "\nEconomia: R$ " + resultado.economia.toFixed(2) +
        "\nPreço final: R$ " + resultado.precoFinal.toFixed(2)
    );
}


/* =================================
   2. CALCULADORA DE PARCELAS
================================= */

function calcularParcelas(valor, quantidade) {
    return valor / quantidade;
}

function iniciarCalculadoraParcelas() {
    const valor = Number(prompt("Digite o valor total da compra:"));

    if (isNaN(valor) || valor <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    const quantidade = Number(prompt("Digite a quantidade de parcelas:"));

    if (
        isNaN(quantidade) ||
        quantidade <= 0 ||
        !Number.isInteger(quantidade)
    ) {
        alert("Digite uma quantidade válida de parcelas!");
        return;
    }

    const valorParcela = calcularParcelas(valor, quantidade);

    alert(
        "RESULTADO DAS PARCELAS\n\n" +
        "Valor da compra: R$ " + valor.toFixed(2) +
        "\nQuantidade de parcelas: " + quantidade +
        "\nValor de cada parcela: R$ " + valorParcela.toFixed(2)
    );
}


/* =================================
   3. SIMULADOR DE INVESTIMENTOS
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

function iniciarSimuladorInvestimentos() {
    const inicial = Number(prompt("Digite o valor inicial do investimento:"));

    if (isNaN(inicial) || inicial < 0) {
        alert("Digite um valor inicial válido!");
        return;
    }

    const aporte = Number(prompt("Digite o valor do depósito mensal:"));

    if (isNaN(aporte) || aporte < 0) {
        alert("Digite um depósito válido!");
        return;
    }

    const taxa = Number(prompt("Digite a taxa de juros mensal (%):"));

    if (isNaN(taxa) || taxa < 0) {
        alert("Digite uma taxa válida!");
        return;
    }

    const meses = Number(prompt("Digite por quantos meses deseja investir:"));

    if (
        isNaN(meses) ||
        meses <= 0 ||
        !Number.isInteger(meses)
    ) {
        alert("Digite uma quantidade válida de meses!");
        return;
    }

    const resultado = simularInvestimento(
        inicial,
        aporte,
        taxa,
        meses
    );

    alert(
        "RESULTADO DO INVESTIMENTO\n\n" +
        "Total investido: R$ " + resultado.totalInvestido.toFixed(2) +
        "\nRendimento: R$ " + resultado.rendimento.toFixed(2) +
        "\nSaldo final: R$ " + resultado.saldoFinal.toFixed(2)
    );
}


/* =================================
   4. DIVISOR DE DESPESAS
================================= */

function calcularTotalDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return total;
}

function iniciarDivisorDespesas() {
    const despesas = [];
    let continuar;

    do {
        const descricao = prompt("Digite a descrição da despesa:");

        if (descricao === null || descricao.trim() === "") {
            alert("Descrição inválida!");
            return;
        }

        const valor = Number(prompt("Digite o valor da despesa:"));

        if (isNaN(valor) || valor <= 0) {
            alert("Digite um valor válido!");
            return;
        }

        despesas.push({
            descricao: descricao,
            valor: valor
        });

        continuar = confirm("Deseja adicionar outra despesa?");

    } while (continuar);

    const pessoas = Number(prompt("Quantas pessoas vão dividir as despesas?"));

    if (
        isNaN(pessoas) ||
        pessoas <= 0 ||
        !Number.isInteger(pessoas)
    ) {
        alert("Digite uma quantidade válida de pessoas!");
        return;
    }

    const total = calcularTotalDespesas(despesas);
    const porPessoa = total / pessoas;

    let detalhes = "";

    for (let i = 0; i < despesas.length; i++) {
        detalhes +=
            "\n" + despesas[i].descricao +
            ": R$ " + despesas[i].valor.toFixed(2);
    }

    alert(
        "RESULTADO DAS DESPESAS\n" +
        detalhes +
        "\n\nTotal: R$ " + total.toFixed(2) +
        "\nNúmero de pessoas: " + pessoas +
        "\nValor por pessoa: R$ " + porPessoa.toFixed(2)
    );
}


/* =================================
   5. MENU DE FERRAMENTAS
================================= */

function executarFerramenta(opcao) {
    switch (opcao) {
        case "desconto":
            iniciarCalculadoraDesconto();
            break;

        case "parcelas":
            iniciarCalculadoraParcelas();
            break;

        case "investimento":
            iniciarSimuladorInvestimentos();
            break;

        case "despesas":
            iniciarDivisorDespesas();
            break;

        default:
            alert("Ferramenta não encontrada!");
    }
}
