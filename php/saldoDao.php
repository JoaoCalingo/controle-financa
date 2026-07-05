<?php
	class SaldoDao{

		public function calcularSaldoTotal(Saldo $saldo){

			$maiorSaldo = maiorSaldo($saldo->getTotalRenda(),$saldo->getTotalGasto());
			$menorSaldo = menorSaldo($saldo->getTotalRenda(),$saldo->getTotalGasto());

			return $saldo->setTotalSaldo($maiorSaldo - $menorSaldo);
		}

		public function pegarRenda(){
			$sql = "SELECT * FROM transacao WHERE tipoTransacao = ?";

			$stmt = Connect::getCon()->prepare($sql);
			$stmt->bindValue(1, "Renda");
			$stmt->execute();

			if ($stmt->rowCount() > 1) {
				return $stmt->fetchAll(PDO::FETCH_ASSOC);
			}
		}

		public function maiorSaldo($renda,$gasto){
			$maiorSaldo = 0;
			if ($renda > $gasto) {
				$maiorSaldo = $renda;
			}else if ($gasto > $renda) {
				$maiorSaldo = $gasto;
			}else{
				$maiorSaldo = $renda;
			}
			return $maiorSaldo;
		}

		public function menorSaldo($renda,$gasto){
			$menorSaldo = 0;
			if ($renda < $gasto) {
				$menorSaldo = $renda;
			}else if ($gasto < $renda) {
				$menorSaldo = $gasto;
			}else{
				$menorSaldo = $gasto;
			}
			return $menorSaldo;
		}
	}

?>