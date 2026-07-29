import * as actions from './action.js';
import * as functions from './functions.js';

const fundo = document.querySelector('#fundo')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnSalvar = document.querySelector('#salv');
const formValor = document.querySelector('.formulario');
const gasto = document.querySelector('#gasto')
const renda = document.querySelector('#renda')
const total = document.querySelector('#total')


transacao.addEventListener("click", () => {
    console.log('link');
    
    functions.mostrarPoP(fundo);
});

btnCancelar.addEventListener("click", (event) => {
    event.preventDefault();
    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
});

btnSalvar.addEventListener("click", async (event) => {
    
    event.preventDefault(); // para não Atualizar a página
       
    let valor = functions.verificarVazio(formValor);

    if (valor === 'ok' ) {
        const foru = new FormData(formValor);
    
        const enviar = {
            method: "POST",
            body: foru
        } 
        
        const response = await fetch("php/fetch.php", enviar);
        
        const dados = await response.json();

        if (dados.status === 'sucesso') {
            actions.mostrarMsg(dados.msg,dados.status);
            
        }else{
            actions.mostrarMsg(dados.msg, dados.status);
        }
       
    }else{
        alert(valor);
    }

    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
    
});

//let bots = [];

async function carregarTabela(){

    let response = await fetch("php/tabela.php")
    const input = document.querySelector('#pq');
    if (input.value != '') {
        const data = new FormData();

        data.append("pesquisa",input.value)
        console.log(data)
        const enviar = {
            method: 'POST',
            body: data
        }

        response = await fetch("php/tabela.php",enviar)
    }

    const dados = await response.json()
 /* 

    for (let i = 0; i < dados.length; i++) {
        if (!bots.includes(dados[i])) {
            bots.push(dados[i]);
        }
    }
        */

    if (dados.length > 0) {
        const tbody = document.getElementById('tbody');
        tbody.innerText = ''

        for (let i = 0; i < dados.length; i++) {

            let imagem = document.createElement('img')
            imagem.src = '../img/icon/delete.png'
            imagem.setAttribute('id', dados[i]['nomeTransacao'])


            let tr = tbody.insertRow();
        
            let td_id = tr.insertCell()
            let td_descricao = tr.insertCell()
            let td_valor = tr.insertCell();
            let td_data = tr.insertCell()
            let td_delete = tr.insertCell()

            td_id.innerHTML = dados[i]['idTransacao'];
            td_descricao.innerHTML = dados[i]['nomeTransacao'];
            if (dados[i]['tipoTransacao'] == "Renda") {
                td_valor.setAttribute('class','valorPositivo')
            }else{
                td_valor.setAttribute('class','valorNegativo')
            }
            td_valor.innerHTML = dados[i]['quantiaTransacao'];
            td_data.innerHTML = dados[i]['dataTransacao'];
            td_delete.appendChild(imagem);


            tbody.appendChild(tr);
        }
    }else{
        const tbody = document.getElementById('tbody');
        tbody.innerText = ''

        for (let i = 0; i < 1; i++) {
            let tr = tbody.insertRow();
        
            let td_id = tr.insertCell()
            let td_descricao = tr.insertCell()
            let td_valor = tr.insertCell();
            let td_data = tr.insertCell()
            let td_delete = tr.insertCell()

            td_id.innerHTML = "-";
            td_descricao.innerHTML = "-";
            td_valor.innerHTML = "-";
            td_data.innerHTML = "-";
            td_delete.innerHTML = "-";


            tbody.appendChild(tr);
        }
    }
}

async function carregarStatus(){
   
    const response = await fetch("php/status.php")
    const dados = await response.json()

    //console.log(dados);
    renda.innerHTML = dados['renda'];
    gasto.innerHTML = dados['gasto'];
    total.innerHTML = dados['saldo'];
}



setInterval(() => {
<<<<<<< HEAD
    carregarStatus()
    carregarTabela()

}, 1000);
=======
    carregarTabela()
    carregarStatus()
   // console.log(bots);
}, 5000);
>>>>>>> fox




