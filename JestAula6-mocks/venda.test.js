const finalizarVenda = require('./venda');
const gateway = require('./gatewayPagamento');

// MÁGICA DO JEST: Substitui todo o arquivo real por funções dublês vazias
jest.mock('./gatewayPagamento');

describe('Testes de Venda com Isolamento (Mocks)', () => {

    it('Deve concluir a venda quando o cartão for aprovado', () => {
        // Configuramos nosso dublê para retornar TRUE especificamente neste teste
        gateway.processarCartaoReal.mockReturnValue(true);

        const resultado = finalizarVenda(101, 150.00, "1234-5678-9012");

        expect(resultado.status).toBe("Venda Concluída");
        expect(resultado.pedido).toBe(101);
    });

    it('Deve recusar a venda quando o gateway retornar falso', () => {
        // Simulando um cenário de cartão sem limite ou recusado
        gateway.processarCartaoReal.mockReturnValue(false);

        const resultado = finalizarVenda(102, 999.00, "0000-0000-0000");

        expect(resultado.status).toBe("Recusada");
    });

});