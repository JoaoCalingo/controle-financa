<?php
	require_once 'php/connection.php';
	require_once 'php/transacao.php';
	require_once 'php/transacaoDao.php';
	require_once 'php/saldo.php';
	require_once 'php/saldoDao.php';

	$sp = new SaldoDao();
	$saldo = new Saldo();

	$renda = is_array($sp->pegarRenda()) ? array_sum($sp->pegarRenda()) : 0;
	$gasto = is_array($sp->pegarGasto()) ? array_sum($sp->pegarGasto()) : 0;


	$saldo->setTotalRenda($renda);
	$saldo->setTotalGasto($gasto);
	$total = $saldo->getTotalRenda() - $saldo->getTotalGasto();

	$saldo->setTotalSaldo($total);
?>
<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="stylesheet" href="css/main.php">
	<title>Fox - Check</title>
	
</head>
<body >
	<div class="master">
		<div class="banner">
			<!--Imagem do banner -->
		</div>

		<div class="card-financa">
			<!--Cards do plano financeiro -->
			<div class="renda card">
				<div class="idTexto">
					<p>Renda</p>
				</div>
				
				<div class="valor">
					<span class="valores"><?php echo $saldo->getTotalRenda() ;?></span> <span class="moeda">kzs</span>
				</div> 

				<span class="status"></span>
			</div>
			<div class="gasto card">
				<div class="idTexto">
					<p>Gasto</p>
				</div>
				
				<div class="valor">
					<span class="valores"><?php echo $saldo->getTotalGasto() ;?></span> <span class="moeda">kzs</span>
				</div> 

				<span class="status"></span>
			</div>
			<div class="total card">
				<div class="idTexto">
					<p>Total</p>
				</div>
				
				<div class="valor">
					<span class="valores"><?php echo $saldo->getTotalSaldo() ;?></span> <span class="moeda">kzs</span>
				</div> 

				<span class="status"></span>
			</div>
		</div>

		<div class="fluxo">

			<div class="fluxo-top">
				<div class="addTrans">
					<a href="#" class="trans" id="nova-Transacao">Nova Transação</a>
				</div>
				<div class="pesqui">
					<input type="text" name="pesquisa" placeholder="pesquisar aqui">
				</div>
			</div>
			<hr>
			<div class="historico">
				<?php
					$td = new TransacaoDao();
				?>
				<table>
					<thead>
						<tr>
							<th>##</th>
							<th>Descrição</th>
							<th>valor</th>
							<th>Data</th>
							<th></th>
						</tr>
					</thead>
					<tbody>
						<span class="x"></span>
						<?php
							if($td->read() > 0){
								foreach($td->read() as $result){
						?>
						<tr>
							<td><?php echo $result['idTransacao']; ?></td>
							<td><?php echo $result['nomeTransacao']; ?></td>
							<?php 
								if ($result['tipoTransacao'] == "Renda"){
							?>		
								<td class="valorPositivo"><?php echo $result['quantiaTransacao']; ?></td>
							<?php
								}else{
							?>
								<td class="valorNegativo"><?php echo $result['quantiaTransacao']; ?></td>
							<?php
								} 
							?>
							<td><?php echo $result['dataTransacao']; ?></td>
							<td><a onclick="<?php $td->consulta($result['idTransacao']); ?>"><img src="./img/icon/delete.png" alt="deletar"></a> </td>
						</tr>
						<?php
								}
							}else{

						?>

						<tr>
							<td>-</td>
							<td>-</td>
							<td>-</td>
							<td>-</td>
							<td>-</td>
						</tr>


						<?php

							}
						?>
					</tbody>
				</table>

			</div>
			
			<!-- Todo fluxo de entrada e saida -->
		</div>
	</div>
	<div id="fundo" >

		<div class="center">

			<div class="janela">

				<form action="" class="formulario" id="form">
					<h2>Nova Transação</h2>
					<input type="text" name="nameTransacao" placeholder="Nome da Transação" id="text">
					<input type="number" name="qtdTransacao" placeholder="Quantia da Transação" id="number">
					<div class="tipoTra">
						<div class="rend-tra">
							<input type="radio" name="tipoTransacao" id="renda" class="radio" value="Renda" checked>
							<label for="renda">Renda</label>
						</div>
						<div class="gast-tra">
							<input type="radio" name="tipoTransacao" id="gasto" class="radio" value="Gasto">
							<label for="gasto">Gasto</label>
						</div>
						
					</div>
					<input type="date" name="datatransacao" id="data">
					<div class="btns">
						<button id="canc">cancelar</button>
						<button type="submit" id="salv">salvar</button>
					</div>
	
				</form>
				
			</div>
		</div>
	</div>

	<!--JavaScript-->
	<script src="js/action.js"></script>
</body>
</html>