//requerer a function
const verificarStatus = require('./fidelidade')

describe(
    'Teste de status de fidelidade (particionamento)', ()=>{
        it('Deve retornar Prata para pontuação baixa(ex:200)', ()=>{
            expect(verificarStatus(200)).toBe('Prata')
        })

        it('Deve retornar Ouro para pontuação alta(ex:800)', ()=>{
            expect(verificarStatus(800)).toBe('Ouro')
        })
    }
)

describe( //Aplicando o conceito das fronteiras, valor por limite !CHAVE DA AULA!
    'Testes de status de fidelidade (por valor limite)', ()=>{
        it('CT-Limite-1: 499 pontos deve ser Prata', ()=>{
            expect(verificarStatus(499)).toBe('Prata')
        })

        it('CT-Limite-2: 500 pontos deve ser Ouro', ()=>{
            expect(verificarStatus(500)).toBe('Ouro')
        })

        it('CT-Limite-3: 501 pontos deve ser Ouro', ()=>{
            expect(verificarStatus(501)).toBe('Ouro')
        })
    }
) 