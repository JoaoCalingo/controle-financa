export function mostrarMsg(texto){
    const elemento = document.getElementById('msg');

    elemento.textContent = texto;
    elemento.style.display = 'block';

    setTimeout(() => {
        elemento.style.display = 'none';
    }, 60000);
}