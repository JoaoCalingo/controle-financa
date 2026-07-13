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
let imagem = document.createElement('img')
imagem.src = './img/icon/delete.png'
let tr = document.createElement('tr')
let td = document.createElement('td')

export function tabela(){
    td.textContent = 'valor 1'
    td.insertBefore(imagem );
    tr.appendChild(td);
    tbody.appendChild(tr);
}
