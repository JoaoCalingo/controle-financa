<?php

require_once './bancoDao.php';

$id = $_POST['id'];

$banco = new Banco();
$resposta = $banco->visualizar($id);

//print_r($resposta)

echo json_encode($resposta[0]);


?>