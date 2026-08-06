import * as actions from './action.js';
import * as functions from './functions.js';
import * as delet from './delete.js';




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

const input = document.querySelector('#pq');
input.addEventListener('keyup', ()=>{

    console.log(input.value)

})

delet.tbody.addEventListener('click', function (e){

    if (e.target.classList.contains('icon-delete')) {
        
        const tr = e.target.closest('tr');
        const id = tr.dataset.id;
        
        console.log('id '+id);

    }

})

setInterval(() => {
    actions.carregarStatus()
    actions.carregarTabela()
    
}, 3000);







//// Mauro fox




