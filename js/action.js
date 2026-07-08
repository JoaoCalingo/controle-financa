import * as functions from './functions.js';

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

function mostrarMsg(texto){
    const elemento = document.getElementById('msg');

    elemento.textContent = texto;
    elemento.style.display = 'block';

    setTimeout(() => {
        elemento.style.display = 'none';
    }, 120000);
}

btnSalvar.addEventListener("click", async (event) => {
    
    event.preventDefault(); // para não Atualizar a página
    console.log('clicou');
    
    let valor = functions.verificarVazio(formValor);

    if (valor === 'ok' ) {
        const foru = new FormData(formValor);
    
        const enviar = {
            method: "POST",
            body: foru
        } 
        
        const response = await fetch("php/fetch.php", enviar);
 
        //const dados = await response.json();

        //console.log(JSON.parse(dados));
        
        /*
        if (dados.status === 'sucesso') {
            mostrarMsg(dados.msg);
        }else{
            mostrarMsg(dados.msg);
        }
       */
    }else{
        alert(valor);
    }

    functions.zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    functions.esconderPoP(fundo);
    
});




