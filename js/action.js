import {mostrarPoP} from './functions.js';
//console.log(mostrarPoP())

const fundo = document.querySelector('#fundo')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnSalvar = document.querySelector('#salv');
const formValor = document.querySelector('.formulario');
let transHistorico = {}

/*
function mostrarPoP(e){
    e.style.display = 'block'; 
}
*/
function esconderPoP(e){
    e.style.display = 'none';
}
    
function zerarOsCampos(e){
    const text = e.querySelector('#text').value = '';
    const number = e.querySelector('#number').value = '';
    const data = e.querySelector('#data').value = '';
    var radio1 = e.querySelector('#renda')
    var radio2 = e.querySelector('#gasto')

    const radio = [radio1,radio2]
 
    radio[0].checked == true ? radio[1].checked = true : radio[1].checked = true;
         
}

transacao.addEventListener("click", () => {
    mostrarPoP(fundo);
});
btnCancelar.addEventListener("click", () => {
    zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    esconderPoP(fundo);
});


btnSalvar.addEventListener("click", async (event) => {
    event.preventDefault();

    const foru = new FormData(formValor)
    
    fetch("./tabela.php", {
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


