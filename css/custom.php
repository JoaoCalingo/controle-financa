<?php header("Content-type: text/css") ?>

@import url(./root.php);
@import url(./pop-pap.php);

.master{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    
    padding: 20px 0;
}
.card-financa{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0 20px;
}
.card{
    border: 1px solid;
    padding: 20px 50px;
    position: relative;
}
.renda {
    color: var(--color-green-text);
    border-color: var(--color-green-card);
}
.renda > .status{
    background-image: url(../img/icon/cima.png);
}
.gasto {
    color: var(--color-red-text);
    border-color: var(--color-red-card);
}
.gasto > .status{
    background-image: url(../img/icon/baixo.png);
}
.total{
    background-color: var(--color-grey-card);
    color: var(--color-white-text);
}
.total > .status{
    background-image: url(../img/icon/total.png);
}
.idTexto{
    position: absolute;
    top: 2px;
    left: 2px; 
    font-size: 11px;
    text-transform:uppercase ;
}
.valor{
    font-size: 2em;
    display: flex;
    justify-content: center;
    align-items: end;
    gap: 5px;
}
.moeda{
    font-size: 14px;
}
.status{
    position: absolute;
    top: 2px;
    right: 10px;
    background-repeat: no-repeat;
    background-size: cover;
    width: 20px;
    height: 20px;
}
.fluxo{

    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 20px;

    width: 15cm;
}
.fluxo-top{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 20px;
}
.addTrans > .trans{
    color: var(--color-green-text);
    text-decoration: underline;

}
.addTrans > .trans:hover{
    color: var(--color-green-text-dark);
    text-decoration: underline;
    
}
.historico{
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 100%;
    height: 50vh;
    overflow-y: scroll;
}
table{
    color: var(--color-white-text);
    background-color: var(--color-fundo-2);
}
thead{
    margin-bottom: 10px;
}
tr{
    background-color: var(--color-black-text);
}
td,th{
    padding: 10px 10px;
}
thead > tr > th{
    text-align: center;
}
tbody > tr > td{
    text-align: center;
}
tbody > tr > td > a > img{
    width: 25px;
    cursor: pointer;
}

.valorPositivo{
    color: var(--color-green-text);
}
.valorNegativo{
    color: var(--color-red-text);
}