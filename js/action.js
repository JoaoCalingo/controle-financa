const fundo = document.querySelector('#fundo')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnSalvar = document.querySelector('#salv');

function mostrarPoP(e){
    e.style.display = 'block'; 
}

transacao.addEventListener("click", () => {
    mostrarPoP(fundo);
});