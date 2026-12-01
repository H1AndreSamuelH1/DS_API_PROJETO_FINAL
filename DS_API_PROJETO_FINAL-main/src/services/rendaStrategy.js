const estrategiasRenda = {
    // Mais recomendado: maior folga no orcamento
    conservador: (renda) => renda * 0.20,

    // Margem equilibrada e mais comum no mercado
    padrao: (renda) => renda * 0.30,

    // Limite maior: exige mais atencao ao restante das contas, mas viavel ou possivel
    flexivel: (renda) => renda * 0.35
};

const filtrarImoveisCompativeis = (imoveis, renda, perfil = 'padrao') => {
    const perfilEntrada = typeof perfil === 'string' && perfil.trim() ? perfil : 'padrao';

    const perfilNormalizado = perfilEntrada
        .toLowerCase()
        .normalize('NFD')                 // Evita falha com maiusculas/minusculas
        .replace(/[\u0300-\u036f]/g, ''); // Remove acentos para casar com a chave do Strategy

    const calcularTeto = estrategiasRenda[perfilNormalizado] || estrategiasRenda.padrao;
    const tetoMensal = calcularTeto(renda);

    const compativeis = imoveis
        .filter((imovel) => imovel.disponibildiade && imovel.modalidade === 'mensal')
        .map((imovel) => {
            const valorTotalMensal = imovel.valorAluguel + (imovel.valorCondominio || 0);
            return {
                ...imovel,
                valorTotalMensal,
                percentualRendaComprometido: Number(((valorTotalMensal / renda) * 100).toFixed(1))
            };
        })
        .filter((imovel) => imovel.valorTotalMensal <= tetoMensal);

    return {
        perfilAplicado: estrategiasRenda[perfilNormalizado] ? perfilNormalizado : 'padrao',
        rendaInformada: renda,
        tetoMensalPermitido: Number(tetoMensal.toFixed(2)),
        totalEncontrados: compativeis.length,
        imoveis: compativeis
    };
};

module.exports = {
    estrategiasRenda,
    filtrarImoveisCompativeis
};