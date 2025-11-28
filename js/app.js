
//Modularização (ES6 Modules)
import { Categoria, ListaGastosPorCategoria } from './classes.js'; 
import { valorNegativo, atualizarInterface } from './utils.js';
//POO
const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros")
)

//Matriz do DOM
const formulário = document.querySelector('form');

formulário.addEventListener('submit', (evento) => {
    //Prevenção do comportamento padrão
    evento.preventDefault();
  
  
        const valorInformado = Number(formulário.elements.valor.value);
        const categoriaInformada = formulário.elements.categoria.value;
        
        if(valorNegativo(valorInformado)){
            alert("Valor inválido. O valor não pode ser negativo.");
            return;
        }

        const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
        categoria.adicionarValor(valorInformado);
        
        atualizarInterface(gastosPorCategoria);
        formulário.reset();
})



