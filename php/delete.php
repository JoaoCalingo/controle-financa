<?php

require_once './bancoDao.php';

$id = $_POST['id'];

$banco = new Banco();
$return = $banco->deletar($id);

echo json_encode($return); // enviar para JS

?>