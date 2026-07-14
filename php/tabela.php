<?php

require_once './bancoDao.php';

// Enviar dados para JS via JSON
$banco = new Banco();
if (isset($_POST['pesquisa'])) {
    //echo "ok";
    $pesquisa = $_POST['pesquisa'];
    $resposta = $banco->pesquisa($pesquisa);
    //print_r($resposta);
}else{
    $resposta = $banco->requisicaoTabela();
}
echo json_encode($resposta);
?>