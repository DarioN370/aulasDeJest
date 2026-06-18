function calcularFrete(isVip, valorCompra, regiao){
    if(isVip){
        return "Frete Gratis"
    }

    if(valorCompra >= 200 && regiao == "Suldeste"){
        return "Frete Gratis"
    }
    
    return "Frete fixo R$30"
}

module.exports = calcularFrete