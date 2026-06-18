function criarUsuario(nome, idade) {
    return{
        nome: nome,
        idade: idade,
        status: 'Ativo'
    };
};

module.exports = criarUsuario