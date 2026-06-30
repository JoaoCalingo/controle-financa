export function mostrarPoP(e){
    e.style.display = 'block'; 
}
export function esconderPoP(e){
    e.style.display = 'none';
}
export function zerarOsCampos(e){
    const text = e.querySelector('#text').value = '';
    const number = e.querySelector('#number').value = '';
    var radio1 = e.querySelector('#renda')
    var radio2 = e.querySelector('#gasto')

    const radio = [radio1,radio2]
 
    if (radio[0].checked == true) {
        radio[1].checked = true
    }else{
        radio[1].checked = true
    }
        
}
