const gateway = require('./gatewayPagamento');

function finalizarVenda(idPedido, valor, numeroCartao) {
    // Nosso código depende do gateway externo
    const pagamentoAprovado = gateway.processarCartaoReal(numeroCartao, valor);

    if (pagamentoAprovado) {
        return { status: "Venda Concluída", pedido: idPedido };
    } else {
        return { status: "Recusada", pedido: idPedido };
    }
}
module.exports = finalizarVenda;