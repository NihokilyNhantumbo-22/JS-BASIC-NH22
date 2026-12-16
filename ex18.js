function calcularViagem() {
    var elErro = document.getElementById('msgErroEx18');
    var elResultado = document.getElementById('resultadoFaturaEx18');

    elErro.innerText = "";
    elResultado.innerHTML = "";
    elResultado.style.display = "none";

    try {
        var valPacote = document.getElementById('selectPacote').value;
        var strViajantes = document.getElementById('numViajantes').value.trim();

        if (!valPacote) {
            throw new Error("Erro: Por favor, selecione um pacote de viagem!");
        }

        if (strViajantes === "") {
            throw new Error("Erro: Digite o número de participantes!");
        }

        var numViajantes = Number(strViajantes);

        if (isNaN(numViajantes)) {
            throw new Error("Erro: O número de viajantes deve ser um valor numérico!");
        }

        if (numViajantes <= 0) {
            throw new Error("Erro: O número de participantes deve ser maior que zero!");
        }

        // Regras do Exercício 18
        var precoPacote = parseFloat(valPacote);
        var subtotalPacote = precoPacote * numViajantes;

        // Seguro de viagem: 0.45% por pessoa
        var seguroPorPessoa = precoPacote * 0.0045;
        var totalSeguro = seguroPorPessoa * numViajantes;

        var subtotalGeral = subtotalPacote + totalSeguro;
        var desconto = 0;

        // Desconto de 5% para grupos com mais de 50 viajantes
        if (numViajantes > 50) {
            desconto = subtotalGeral * 0.05;
        }

        var totalFinal = subtotalGeral - desconto;

        // Exibição na Tela com getElementById
        elResultado.innerHTML = 
            "<h3 style='color: #003366; margin-bottom: 10px;'>Fatura Detalhada da Viagem</h3>" +
            "<p><strong>Número de Viajantes:</strong> " + numViajantes + "</p>" +
            "<p><strong>Subtotal dos Pacotes:</strong> " + subtotalPacote.toFixed(2) + " MT</p>" +
            "<p><strong>Seguro de Viagem (0.45% por pessoa):</strong> " + totalSeguro.toFixed(2) + " MT</p>" +
            "<p><strong>Desconto Grupo > 50 (5%):</strong> " + desconto.toFixed(2) + " MT</p>" +
            "<hr style='margin: 10px 0;'>" +
            "<p style='font-size: 1.2rem; color: #003366;'><strong>Total a Pagar: " + totalFinal.toFixed(2) + " MT</strong></p>";

        elResultado.style.display = "block";

    } catch (e) {
        elErro.innerText = e.message;
    } finally {
        // Bloco final para garantir encerramento limpo
    }
}