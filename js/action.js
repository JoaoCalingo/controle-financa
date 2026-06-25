const fundo = document.querySelector('#fundo')
const transacao = document.querySelector('#nova-Transacao') 
const btnCancelar = document.querySelector('#canc');
const btnSalvar = document.querySelector('#salv');
let transHistorico = {}

function mostrarPoP(e){
    e.style.display = 'block'; 
}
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
function pegarosCampos(e){
    const text = e.querySelector('#text').value ;
    const number = e.querySelector('#number').value ;
    const data = e.querySelector('#data').value;
    var radio1 = e.querySelector('#renda')
    var radio2 = e.querySelector('#gasto')
    const radio = [radio1,radio2]
    
    var verdade;
    radio[0].checked == true ? verdade = radio[0] : verdade = radio[1];
    
    return criarObjecto(text,number,verdade.id,data);
}
function criarObjecto(nome,valor,tipo,data){
    var historico = {
        nome: nome,
        quantia: valor,
        tipo: tipo,
        data: data
    } 
    
    return historico;
}

transacao.addEventListener("click", () => {
    mostrarPoP(fundo);
});
btnCancelar.addEventListener("click", () => {
    zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    esconderPoP(fundo);
});
btnSalvar.addEventListener("click", () => {
    transHistorico = pegarosCampos(fundo.querySelector('.center .janela .formulario'))
    
    let f = JSON.stringify(transHistorico)
    console.log(f);

    
    zerarOsCampos(fundo.querySelector('.center .janela .formulario'))
    esconderPoP(fundo);
})


