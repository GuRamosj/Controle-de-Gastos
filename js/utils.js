// Funções utilitárias
const obterElemento = (id) => document.getElementById(id);

export const formataMoeda = (valor) => {
    valor = Number(valor) || 0; // garante que é número
    return valor.toFixed(2).replace('.', ',');
};

// Função pura
export const valorNegativo = (valor) => Number(valor) < 0;

export const atualizarInterface = (gastosPorCategoria) => {

    const categorias = gastosPorCategoria.categorias;

    categorias.forEach(({nome, valor}) => {
        const elemento = obterElemento(nome);
        elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`;
    });

    const elementoTotal = obterElemento("Total");
    elementoTotal.textContent = `Total: R$ ${formataMoeda(gastosPorCategoria.obterTotal())}`;
};