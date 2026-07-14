export function mostrarPoP(e){
    e.style.display = 'block'; 
}
export function esconderPoP(e){
    e.style.display = 'none';
}
export function zerarOsCampos(e){
    const text = e.querySelector('#text').value = '';
    const number = e.querySelector('#number').value = '';
    var radio1 = e.querySelector('#renda_R')
    var radio2 = e.querySelector('#gasto_G')
    const data = e.querySelector('#data').value = '';

    const radio = [radio1,radio2]
    console.log(radio);
    
 
    if (radio[0].checked == true) {
        radio[0].checked = true
    }else{
        radio[0].checked = true
    }
        
}
export function verificarVazio(e){
    
    const text = e.querySelector('#text').value ;
    const number = e.querySelector('#number').value ;
    const data = e.querySelector('#data').value;

    if (text === '') {
        return 'Infome o Nome';
    }else if (number === '') {
        return 'Infome a Quantia';
    }else if (data === '') {
        return 'Infome a Data';
    }
    
    return 'ok';
}
export function pegarosCampos(e){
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
export function criarObjecto(nome,valor,tipo,data){
    var historico = {
        nome: nome,
        quantia: valor,
        tipo: tipo,
        data: data
    } 
    
    return historico;
}