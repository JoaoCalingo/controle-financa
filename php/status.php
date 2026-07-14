<?php

require_once './saldoDao.php';

$saldo = new SaldoDao();

$result1 = $saldo->pegarRenda();
$result2 = $saldo->pegarGasto();

$renda = $result1 != null ? $result1 : 0;
$gasto = $result2 != null ? $result2 : 0;

$totalRenda = is_array($renda) ? array_sum($renda) : $renda;
$totalGasto = is_array($gasto) ? array_sum($gasto) : $gasto;
$totalSaldo = $totalRenda - $totalGasto;

$status = ['renda'=> $totalRenda, 'gasto'=> $totalGasto, 'saldo' => $totalSaldo];

echo json_encode($status);
?>