import * as actions from './action.js';
import * as functions from './functions.js';
import * as tabela from './tabela.js';

const fundo = document.querySelector('#fundo')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnSalvar = document.querySelector('#salv');
const formValor = document.querySelector('.formulario');
let transHistorico = {}

transacao.addEventListener("click", () => {
    functions.mostrarPoP(fundo);
});
btnCancelar.addEventListener("click", () => {
    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
});

const ws = new WebSocket('ws://localhost:8000/')

ws.addEventListener('open', console.log)
ws.addEventListener('message', console.log)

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

        console.log(dados[0]);
        
        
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





