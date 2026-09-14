import * as actions from './action.js';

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
    
    if (radio[0].checked == true) {
        radio[0].checked = true
    }else{
        radio[0].checked = true
    }
        
}

export function limitarInputData(input){
    
    const hoje = new Date();
    const ano = hoje.getFullYear();
    //console.log(hoje.toISOString().split("T")[0]);
    //console.log(ano);

    input.min = `{ano}-01-01`;
    input.max = hoje.toISOString().split("T")[0]
}
//.split("T")[0]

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
    
}

export function tabelaVazia(tbody){
    for (let i = 0; i < 1; i++) {
        let tr = tbody.insertRow();
    
        let td_id = tr.insertCell()
        let td_descricao = tr.insertCell()
        let td_valor = tr.insertCell();
        let td_data = tr.insertCell()
        let td_delete = tr.insertCell()

        td_id.innerHTML = "-";
        td_descricao.innerHTML = "-";
        td_valor.innerHTML = "-";
        td_data.innerHTML = "-";
        td_delete.innerHTML = "-";


        tbody.appendChild(tr);
    }
}

export function conteudoTabela(tbody,dados){
    for (let i = 0; i < dados.length; i++) {
    
        let div = document.createElement('div')

        let imagem1 = document.createElement('img')
        let imagem2 = document.createElement('img')
        let imagem3 = document.createElement('img')

        imagem1.src = '../img/icon/view.png'
        imagem1.setAttribute('class', 'icon-view')

        imagem2.src = '../img/icon/edit.png'
        imagem2.setAttribute('class', 'icon-edit')

        imagem3.src = '../img/icon/delete.png'
        imagem3.setAttribute('class', 'icon-delete')
        
        //dados[i]['idTransacao']

        let tr = tbody.insertRow();
        tr.setAttribute('data-id', dados[i]['idTransacao'])
    
        let td_id = tr.insertCell()
        let td_descricao = tr.insertCell()
        let td_valor = tr.insertCell();
        let td_data = tr.insertCell()
        let td_acao = tr.insertCell()

        td_id.innerHTML = dados[i]['idTransacao'];
        td_descricao.innerHTML = dados[i]['nomeTransacao'];
        if (dados[i]['tipoTransacao'] == "Renda") {
            td_valor.setAttribute('class','valorPositivo')
        }else{
            td_valor.setAttribute('class','valorNegativo')
        }
        td_valor.innerHTML = dados[i]['quantiaTransacao'];
        td_data.innerHTML = dados[i]['dataTransacao'];

        div.appendChild(imagem1)
        div.appendChild(imagem2)
        div.appendChild(imagem3)

        td_acao.appendChild(div);

        tbody.appendChild(tr);
    }

}

export async function salvar(formValor){

    let valor = verificarVazio(formValor);
    
    if (valor === 'ok' ) {
        const foru = new FormData(formValor);
    
        const enviar = {
            method: "POST",
            body: foru
        } 
        
        const response = await fetch("php/fetch.php", enviar);
        
        const dados = await response.json();

        if (dados.status === 'sucesso') {
            actions.mostrarMsg(dados.msg,dados.status);
            
        }else{
            actions.mostrarMsg(dados.msg, dados.status);
        }
        
    }else{
        alert(valor);
    }
}

export async function editar(formulario2){
    let valor = verificarVazio(formulario2);
      
    let id = document.querySelector(".edit-id").innerHTML.split("ID: ")[1];


    if (valor === 'ok' ) {
        let formData = new FormData(formulario2);

        formData.append('idTransacao', id)
        
        const enviar = {
            method: "POST",
            body: formData
        } 

        const response = await fetch("php/edit.php", enviar);
        
        const dados = await response.json();

        if (dados.status === 'sucesso') {
            actions.mostrarMsg(dados.msg,dados.status);
        }else{
            actions.mostrarMsg(dados.msg, dados.status);
        }
        
        
    }else{
        alert(valor);
    }
}

export async function eliminar(e){

    const tr = e.target.closest('tr');
    const id = tr.dataset.id;

    let respost = confirm('Deseja Eliminar a Transação '+id)

    if (respost) {
        
        const valor = new FormData();

        valor.append("id",id)

        const enviar = {
            method: "POST",
            body: valor
        } 

        const response = await fetch("php/delete.php", enviar);
        
        const dados = await response.json();

        if (dados.status === 'sucesso') {
            actions.mostrarMsg(dados.msg,dados.status);
            
        }else{
            actions.mostrarMsg(dados.msg, dados.status);
        }
    }
}

export async function visualizar(e){
    //Pegar o id 
    const tr = e.target.closest('tr');
    const id = tr.dataset.id; 

    //Enviar para o php
    const valor = new FormData();
    
    valor.append("id",id)

    const enviar = {
        method: "POST",
        body: valor
    } 

    const response = await fetch("php/view.php", enviar);
    
    //Receber dados do PHP
    const dados = await response.json();

    //Inserir no modal
    document.querySelector(".view-id").textContent = "ID: "+dados['idTransacao']
    document.querySelector(".view-nome").textContent = "Nome: "+dados['nomeTransacao']
    document.querySelector(".view-quantia").textContent = "Quantia: "+dados['quantiaTransacao']
    document.querySelector(".view-tipo").textContent = "tipo: "+dados['tipoTransacao']
    document.querySelector(".view-data").textContent = "Data: "+dados['dataTransacao']
}

export async function editMostrar(e){
    //Pegar o id 
    const tr = e.target.closest('tr');
    const id = tr.dataset.id; 

    //Enviar para o php
    const valor = new FormData();
    
    valor.append("id",id)

    const enviar = {
        method: "POST",
        body: valor
    } 

    const response = await fetch("php/view.php", enviar);
    
    //Receber dados do PHP
    const dados = await response.json();

    //Inserir no modal
    document.querySelector(".edit-id").textContent = "ID: "+dados['idTransacao']
    document.querySelector(".edit-nome").value = dados['nomeTransacao']
    document.querySelector(".edit-quantia").value = dados['quantiaTransacao']      

    if (dados['tipoTransacao'] == 'Renda') {
        document.querySelector("#edit-renda").checked = true
    }else{
        document.querySelector("#edit-gasto").checked = true
    }

    document.querySelector(".edit-data").value = dados['dataTransacao']
}