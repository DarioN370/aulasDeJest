const criarUsuario = require ('./usuario')

describe('Suíte de testes: Criando user', () => {
    //1 validar o conteudo, usar o toEqual pra comparar tudo
    it('ct-001: Deve comparar o objeto retornado com o esperado', ()=>{
        const usuarioRetornado = criarUsuario('João', 25); //nao passei status pq pediu fix

        const usuarioEsperado = {
            nome: 'João',
            idade: 25,
            status: 'Ativo'
        };

        //usa toEqual pra comparar a estrutura toda do objeto
        expect(usuarioRetornado).toEqual(usuarioEsperado);
    })

    //2 valida as props separadas
    it('ct-001: Deve validar cada propriedade individual', ()=>{
        const usuarioRetornado = criarUsuario('João', 25);

        //TOBEs para valores simples (numero e String)
        expect(usuarioRetornado.nome).toBe('João');
        expect(usuarioRetornado.idade).toBe(25);
        expect(usuarioRetornado.status).toBe('Ativo');
    })
    
})
