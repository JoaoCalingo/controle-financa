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
const formulario2 = document.querySelector('#formulario2')
const gasto = document.querySelector('#gasto')
const renda = document.querySelector('#renda')
const total = document.querySelector('#total')

const data = document.querySelector('#data')
const data2 = document.querySelector('.edit-data')

const btnEdit = document.querySelector('#btnEditar')

transacao.addEventListener("click", () => {
    functions.mostrarPoP(fundo);
});

btnCancelar.addEventListener("click", (event) => {
    event.preventDefault();
    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
});

btnCancelar_edit.addEventListener("click", (event) => {
    event.preventDefault();
    functions.esconderPoP(fundo_edit);
})

btnFechar_view.addEventListener("click", (event) => {
    event.preventDefault();
    functions.esconderPoP(fundo_view);
})

btnSalvar.addEventListener("click", async (event) => {
    
    event.preventDefault(); // para não Atualizar a página
    
    //salvar no Banco
    functions.salvar(formValor)

    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
    
});

btnEdit.addEventListener('click', async function (e){
    e.preventDefault();

    let valor = functions.verificarVazio(formulario2);
  
    let id = document.querySelector(".edit-id").innerHTML.split("ID: ")[1];


    if (valor === 'ok' ) {
        let formData = new FormData(formulario2);

        formData.append('idTransacao', id)
        
        const enviar = {
            method: "POST",
            body: formData
        } 

        console.log(formData);

        
        const response = await fetch("php/edit.php", enviar);
        
       // const dados = await response.json();

        if (dados.status === 'sucesso') {
            actions.mostrarMsg(dados.msg,dados.status);
        }else{
            actions.mostrarMsg(dados.msg, dados.status);
        }
        
        
    }else{
        alert(valor);
    }
})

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
        functions.editMostrar(e)
    }


})

setInterval(() => {
    actions.carregarTabela()
}, 1000);

functions.limitarInputData(data)
functions.limitarInputData(data2)

//// Mauro fox