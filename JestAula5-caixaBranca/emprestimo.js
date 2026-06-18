function analisarCredito(renda, scoreSerasa){
    if (scoreSerasa < 400){
        return "Negado, score baixo"
    }

    if (renda >= 5000){
        return "APROVADO: Cliente VIP"
    }else{
        return "Aprovado: Cliente padrão"
    }
}

module.exports = analisarCredito