//O segredo do teste de caixa preta é sempre olhar o que entra (os parâmetros) e o tipo de dado que sai (String, Booleano, Número, Objeto)

function podeAssistir(idade) {
    return idade >= 18; 
}
module.exports = podeAssistir;
