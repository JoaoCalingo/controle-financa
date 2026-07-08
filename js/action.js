import {mostrarPoP, 
        esconderPoP, 
        zerarOsCampos,
} from './functions.js';
//console.log(mostrarPoP())

const fundo = document.querySelector('#fundo')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnSalvar = document.querySelector('#salv');
const formValor = document.querySelector('.formulario');
let transHistorico = {}

transacao.addEventListener("click", () => {
    mostrarPoP(fundo);
});
btnCancelar.addEventListener("click", () => {
    zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    esconderPoP(fundo);
});


btnSalvar.addEventListener("click", event => {
    event.preventDefault();

    const foru = new FormData(formValor)
    
    fetch("php/fetch.php", {
        method: "POST",
        body: foru
    })
    .then((dados) => dados.json())
    .catch((err) => console.log(err))


    //const x = document.querySelector('.x');
    //x.innerHTML = "ola";

    
    
    //zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    //fundo.querySelector('.center .janela .formulario').reset();
    //esconderPoP(fundo);
    
});


