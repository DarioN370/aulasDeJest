function verificarStatusFidelidade(pontos){
    // O bug esta aqui, mas o testador de caixa preta não sabe onde ele esta!
    if(pontos >= 500){
        return 'Ouro'
    } else {
        return 'Prata'
    }
}

module.exports = verificarStatusFidelidade