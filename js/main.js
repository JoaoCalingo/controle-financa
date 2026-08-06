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

delet.tbody.addEventListener('click', async function (e){

    if (e.target.classList.contains('icon-delete')) {
        
        const tr = e.target.closest('tr');
        const id = tr.dataset.id;

        let respost = confirm('Deseja mesmo Eliminar o a Transação '+id)

        console.log(respost)

        if (respost) {
            
            const valor = new FormData();

            valor.append("id",id)

            const enviar = {
                method: "POST",
                body: valor
            } 

            const response = await fetch("php/delete.php", enviar);
            
            const dados = await response.json();

            if (dados.status === 'sucesso') {
                actions.mostrarMsg(dados.msg,dados.status);
                
            }else{
                actions.mostrarMsg(dados.msg, dados.status);
            }
        }
        /*
        const valor = new FormData();

        valor.append("id",id)

        const enviar = {
            method: "POST",
            body: valor
        } 

        const response = await fetch("php/delete.php", enviar);
        
        const dados = await response.json();

        if (dados.status === 'sucesso') {
            actions.mostrarMsg(dados.msg,dados.status);
            
        }else{
            actions.mostrarMsg(dados.msg, dados.status);
        }
        */
        
    }

})

setInterval(() => {
    actions.carregarStatus()
    actions.carregarTabela()
    
}, 2000);







//// Mauro fox




