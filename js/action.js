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

//funcao pra carregar o status
async function carregarStatus(){
   
    const response = await fetch("php/status.php")
    const dados = await response.json()

    renda.innerHTML = dados['renda'];
    gasto.innerHTML = dados['gasto'];
    total.innerHTML = dados['saldo'];
}

export async function carregarTabela(){

    let response = await fetch("php/tabela.php")

    const input = document.querySelector('#pq');
    
    if (input.value != '') {
        const data = new FormData();

        data.append("pesquisa",input.value)
        
        const enviar = {
            method: 'POST',
            body: data
        }

        response = await fetch("php/tabela.php",enviar)
    }
    
    const dados = await response.json()


    const tbody = document.getElementById('tbody');
    tbody.innerText = ''

    if (dados.length > 0) { // se a tabela tiver conteudo
       
        functions.conteudoTabela(tbody,dados);
        
    }else{ //se a tabela estiver vazia

        functions.tabelaVazia(tbody);
    }

    carregarStatus()
}



