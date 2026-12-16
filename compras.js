var carrinho = [];

function adicionarProduto() {
    var elErro = document.getElementById('msgErroCompras');
    var elSucesso = document.getElementById('msgSucessoCompras');
    
    elErro.innerText = "";
    elSucesso.innerText = "";

    try {
        var combo = document.getElementById('comboProduto');
        var inputQtd = document.getElementById('txtQuantidade');

        var valorSelecionado = combo.value;
        var quantidadeAdicionar = parseInt(inputQtd.value);

        if (!valorSelecionado) {
            throw new Error("Erro: Por favor, selecione um produto!");
        }

        if (isNaN(quantidadeAdicionar) || inputQtd.value.trim() === "") {
            throw new Error("Erro: Digite uma quantidade válida em formato numérico!");
        }

        if (quantidadeAdicionar <= 0) {
            throw new Error("Erro: A quantidade deve ser maior que zero!");
        }

        var dados = valorSelecionado.split('|');
        var nomeProduto = dados[0];
        var precoProduto = parseFloat(dados[1]);

        // Verificar se o produto já existe no carrinho
        var indexEncontrado = -1;
        for (var j = 0; j < carrinho.length; j++) {
            if (carrinho[j].nome === nomeProduto) {
                indexEncontrado = j;
                break;
            }
        }

        if (indexEncontrado !== -1) {
            // O produto JÁ EXISTE no carrinho: somar as quantidades
            var novaQuantidade = carrinho[indexEncontrado].quantidade + quantidadeAdicionar;

            if (novaQuantidade > 10) {
                throw new Error("Erro: A quantidade total para este item não pode ultrapassar 10! (Você já tem " + carrinho[indexEncontrado].quantidade + " no carrinho)");
            }

            carrinho[indexEncontrado].quantidade = novaQuantidade;
        } else {
            // O produto NÃO EXISTE no carrinho: verificar limite de 5 produtos diferentes
            if (carrinho.length >= 5) {
                throw new Error("Erro: Só é permitido adicionar até 5 produtos diferentes!");
            }

            if (quantidadeAdicionar > 10) {
                throw new Error("Erro: A quantidade máxima permitida por item é 10!");
            }

            carrinho.push({
                nome: nomeProduto,
                preco: precoProduto,
                quantidade: quantidadeAdicionar
            });
        }

        elSucesso.innerText = "Produto adicionado/atualizado com sucesso!";
        atualizarTabela();

    } catch (erro) {
        elErro.innerText = erro.message;
    } finally {
        document.getElementById('comboProduto').value = "";
        document.getElementById('txtQuantidade').value = "";
    }
}

function removerProduto(index) {
    carrinho.splice(index, 1);
    atualizarTabela();
}

function atualizarTabela() {
    var corpoTabela = document.getElementById('corpoTabela');
    corpoTabela.innerHTML = "";

    var totalGeral = 0;

    // Ciclo FOR
    for (var idx = 0; idx < carrinho.length; idx++) {
        var item = carrinho[idx];
        var subtotal = item.preco * item.quantidade;

        var tr = document.createElement('tr');
        tr.innerHTML = "<td>" + item.nome + "</td>" +
                       "<td>" + item.preco.toFixed(2) + " MT</td>" +
                       "<td>" + item.quantidade + "</td>" +
                       "<td>" + subtotal.toFixed(2) + " MT</td>" +
                       "<td><button onclick='removerProduto(" + idx + ")'>Remover</button></td>";
        
        corpoTabela.appendChild(tr);
    }

    // Ciclo WHILE
    var contador = 0;
    while (contador < carrinho.length) {
        totalGeral += (carrinho[contador].preco * carrinho[contador].quantidade);
        contador++;
    }

    document.getElementById('txtTotalCompras').innerText = "Total a Pagar: " + totalGeral.toFixed(2) + " MT";
}