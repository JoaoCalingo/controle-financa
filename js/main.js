import * as actions from './action.js';
import * as functions from './functions.js';
import * as delet from './delete.js';


const fundo = document.querySelector('#fundo')
const fundo_edit = document.querySelector('#fundo-edit')
const fundo_view = document.querySelector('#fundo-view')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnCancelar_edit = document.querySelector('#canc-edit');
const btnFechar_view = document.querySelector('#fechar-view');
const btnSalvar = document.querySelector('#salv');
const formValor = document.querySelector('.formulario');
const gasto = document.querySelector('#gasto')
const renda = document.querySelector('#renda')
const total = document.querySelector('#total')

const data = document.querySelector('#data')

transacao.addEventListener("click", () => {
    functions.mostrarPoP(fundo);
});

btnCancelar.addEventListener("click", (event) => {
    event.preventDefault();
    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
});

btnCancelar_edit.addEventListener("click", (event) => {
    functions.esconderPoP(fundo_edit);
})

btnFechar_view.addEventListener("click", (event) => {
    functions.esconderPoP(fundo_view);
})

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

const janela2 = document.querySelector(".janela2")
let idView = janela2.querySelector(".view-id")

delet.tbody.addEventListener('click', async function (e){

    if (e.target.classList.contains('icon-delete')) {
        functions.eliminar(e)
    }

    if(e.target.classList.contains('icon-view')){
        //mostrar o modal de view
        functions.mostrarPoP(fundo_view);
        functions.visualizar(e)
    }
    
    if(e.target.classList.contains('icon-edit')){
        functions.mostrarPoP(fundo_edit);
        
         //Pegar o id 
        const tr = e.target.closest('tr');
        const id = tr.dataset.id; 

        //Enviar para o php
        const valor = new FormData();
        
        valor.append("id",id)

        const enviar = {
            method: "POST",
            body: valor
        } 

        const response = await fetch("php/view.php", enviar);
        
        //Receber dados do PHP
        const dados = await response.json();

        //Inserir no modal
        document.querySelector(".edit-id").textContent = "ID: "+dados['idTransacao']
        document.querySelector(".edit-nome").value = dados['nomeTransacao']
        document.querySelector(".edit-quantia").value = dados['quantiaTransacao']
        
        console.log(dados['tipoTransacao'] == 'Renda');
        

        if (dados['tipoTransacao'] == 'Renda') {
            document.querySelector("#edit-renda").checked = true
        }else{
            document.querySelector("#edit-gasto").checked = true
        }
        
        //document.querySelector(".edit-tipo").textContent = "tipo: "+dados['tipoTransacao']
        document.querySelector(".edit-data").value = dados['dataTransacao']
    }


})

setInterval(() => {
    actions.carregarTabela()
}, 1000);

functions.limitarInputData(data)

//// Mauro fox