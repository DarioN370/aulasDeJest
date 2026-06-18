function processarCartaoReal(numeroCartao, valor) {
    // Finja que este código demora 3 segundos, bate na API da Visa/Mastercard
    console.log("CHAMADA REAL: Cobrando dinheiro de verdade do cartão...");
    return true; 
}
module.exports = { processarCartaoReal };