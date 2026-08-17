<?php

$id = $_POST['id'];

$banco = new Banco();
$resposta = $banco->view($id);

print_r($resposta);

echo json_encode($resposta);


?>