<?php

require_once './bancoDao.php';

// Enviar dados para JS via JSON
$banco = new Banco();
$resposta = $banco->requisicaoTabela();
echo json_encode($resposta);
?>