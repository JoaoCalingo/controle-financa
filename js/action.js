import * as functions from './functions.js';

export function mostrarMsg(texto , status){
    const elemento = document.getElementById('msg');

    elemento.textContent = texto;
    if (status === 'sucesso') {
        elemento.style.backgroundColor = 'var(--color-fundo-pop-pap)';
        elemento.style.color = 'var(--color-green-text)';
        elemento.style.borderColor = 'var(--color-green-card)'
    }else{
        elemento.style.backgroundColor = 'var(--color-fundo-pop-pap)';
        elemento.style.color = 'var(--color-red-text)';
        elemento.style.borderColor = 'var(--color-red-card)'
    }
    elemento.style.display = 'block';
    
    setTimeout(() => {
        elemento.style.display = 'none';
    }, 5000);
}

//função pra carregar o status
export async function carregarStatus(){
   
    const response = await fetch("php/status.php")
    const dados = await response.json()

    renda.innerHTML = dados['renda'];
    gasto.innerHTML = dados['gasto'];
    total.innerHTML = dados['saldo'];
}

//função para carregar a tabela
export async function carregarTabela(){

    let response = await fetch("php/tabela.php")
    const dados = await response.json()

    const tbody = document.getElementById('tbody');
    tbody.innerText = ''

    if (dados.length > 0) { 
        // se a tabela tiver conteudo
       
        functions.conteudoTabela(tbody,dados);
        
    }else{ 
        //se a tabela estiver vazia

        functions.tabelaVazia(tbody);
    }
}



