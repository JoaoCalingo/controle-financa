<?php header("Content-type: text/css"); ?>
@import url(./root.php);

#fundo{
    display: none;
    background-color: var(--color-fundo-pop-pap);
    position: absolute;
    top: 0;
    width: 100vw;
    height: 100vh;
    backdrop-filter: blur;
}
.center{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100vw;
    height: 100vh;
}
.formulario{
    background-color: var(--color-pop-pap);
    padding: 20px 10px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
.formulario > h2{
    width: 30vw;
    color: var(--color-white-text);
}
.formulario > #text,
.formulario > #text::placeholder,
.formulario > #number,
.formulario > #number::placeholder,
.formulario > #data,
.formulario > #data::placeholder{
    padding: 0 0 0 5px;
    border: none;
    height: 40px;
    font-size: 14px;
    background-color: var(--color-white-card);
}
.tipoTra{
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 20px;
}

.tipoTra > .rend-tra > label{
    color: var(--color-green-text);
    cursor: pointer;
}

.tipoTra > .gast-tra > label{
    color: var(--color-red-text);
    cursor: pointer;
}
.btns{
    display: flex;
    gap: 20px;
}
.btns > #canc{
    cursor: pointer;
    background: transparent;
    border: 1px solid var(--color-red-text);
    color: var(--color-red-text);
    font-size: 15px;
    border-radius: 2px;
    padding: 10px 55px;
    width: 50%;
}
.btns > #salv{
    cursor: pointer;
    background: transparent;
    border: 1px solid var(--color-green-text);
    color: var(--color-green-text);
    font-size: 15px;
    border-radius: 2px;
    padding: 10px 55px;
    width: 50%;
}