// requerer a logica de negocios
const calcularFrete = require('./frete')

describe('Tabela de decisão para frete gratis', ()=>{
    //criar uma matriz onde cada linha é um caso de teste
    // colunas: (isVip, valorCompra, regiao, resultadoEsperado)
    test.each([
        [true, 50, "Norte", "Frete Gratis"], //CT01: VIP GANHA INDEPENDENTE DE TUDO
        [false, 250, "Suldeste", "Frete Gratis"],//CT02: User comum, mas compra maior que 200 e ele é do suldeste
        [false, 150, "Suldeste", "Frete fixo R$30"],//CT03: User comum, menor que 200, e do Suldeste
        [false, 300, "Sul", "Frete fixo R$30"],//CT04: User comum. maior que 200 mas ele nao é do suldeste
    ])(
        'Cliente VIP: %s | Valor: R$ %i | Região: %s => Esperado: %s ',
        (isVip, valorCompra, regiao, resultadoEsperado) =>{
            //Aqui dentro escrevemos o teste apenas uma vez
            const resultado = calcularFrete (isVip, valorCompra, regiao)
            expect(resultado).toBe(resultadoEsperado)
        }
    )
})