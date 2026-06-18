//requerer a function
const podeAssistir = require('./classificacao')

describe(
    'Teste de classificacao de idade', ()=>{
        it('Deve liberar a entrada (maior de idade)', ()=>{
            expect(podeAssistir(25)).toBe(true)
        })

        it('Deve barrar a entrada (menor de idade)', ()=>{
            expect(podeAssistir(10)).toBe(false)
        })
    }
)

describe( //Aplicando o conceito das fronteiras, valor por limite !CHAVE DA AULA!
    'Testes de classificacao de idade (por valor limite)', ()=>{
        it('CT-Limite-1: 17 anos deve ser barrado', ()=>{
            expect(podeAssistir(17)).toBe(false)
        })

        it('CT-Limite-2: 18 anos deve ser liberado', ()=>{
            expect(podeAssistir(18)).toBe(true)
        })

        it('CT-Limite-3: 19 anos deve ser liberado', ()=>{
            expect(podeAssistir(19)).toBe(true)
        })
    }
) 