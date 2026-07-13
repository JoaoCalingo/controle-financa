export function mostrarMsg(texto , status){
    const elemento = document.getElementById('msg');

    elemento.textContent = texto;
    if (status === 'sucesso') {
        elemento.style.backgroundColor = 'var(--color-fundo-pop-pap)';
        elemento.style.color = 'var(--color-green-text)';
        elemento.style.borderColor = 'var(--color-green-card)'
    }else{
        elemento.style.backgroundColor = 'var(--color-fundo-pop-pap)';
        elemento.style.color = 'var(--color-red-text)';
        elemento.style.borderColor = 'var(--color-red-card)'
    }
    elemento.style.display = 'block';
    setTimeout(() => {
        elemento.style.display = 'none';
    }, 5000);
}





