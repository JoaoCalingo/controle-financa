<?php

require_once './connection.php';
require_once './transacao.php';
require_once './transacaoDao.php';

/* Recebendo os dados do JS para PHP via POST
 * Colocando os valores vindo do JS para os setters da class transacao
 * Depos levar para o TransacaoDao
 */

echo $_POST['nameTransacao'];

/*
$ts = new Transacao();
$ts->setNome($_POST['nameTransacao']);
$ts->setQtd($_POST['qtdTransacao']);
$ts->setTipo($_POST['tipoTransacao']);
$ts->setData($_POST['datatransacao']);
*/

/*Ação do Sistema*/
//$td = new TransacaoDao();
//echo json_encode($td->insert($ts));

?>