/*export function mostrarMsg(texto){
    const elemento = document.getElementById('msg');

    elemento.textContent = texto;
    elemento.style.display = 'block';

    setTimeout(() => {
        elemento.style.display = 'none';
    }, 60000);
}
*/
const tbody = document.getElementById('tbody');

export function exibirTabela(valor_id, valor_descricao, valor_Quantia, valor_data) {

    let imagem = document.createElement('img')
    imagem.src = '../img/icon/delete.png'
    let tr = tbody.insertRow();
    
    
    let td_id = tr.insertCell()
    let td_descricao = tr.insertCell()
    let td_valor = tr.insertCell();
    let td_data = tr.insertCell()
    let td_delete = tr.insertCell()

    td_id.innerHTML = valor_id;
    td_descricao.innerHTML = valor_descricao;
    td_valor.innerHTML = valor_Quantia;
    td_data.innerHTML = valor_data;
    td_delete.appendChild(imagem);


    tbody.appendChild(tr);
}
