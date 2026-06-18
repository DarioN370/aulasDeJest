const analisarCredito = require('./emprestimo')

describe('Teste de aprovacao de emprestimo', () => {
    it('CT01: Deve aprovar como cliente VIP para score alto e renda alta', ()=>{
        const resultado = analisarCredito(6000, 800)
        expect(resultado).toBe("APROVADO: Cliente VIP")
    })

    it('CT02: Deve negar o emprestimo se o score for menor que 400', ()=>{
        const resultado = analisarCredito(6000, 300)
        expect(resultado).toBe("Negado, score baixo")
    })

    it('CT03: Deve aprovar como cliente padrao para score bom e renda menor que 5000', ()=>{
        const resultado = analisarCredito(3000, 700)
        expect(resultado).toBe("Aprovado: Cliente padrão")
    })
})