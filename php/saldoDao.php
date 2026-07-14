<?php

	require_once './connection.php';

	class SaldoDao{

		public function pegarRenda(){
			
			$sql = "SELECT * FROM transacao WHERE tipoTransacao = ?";

			$stmt = Connect::getCon()->prepare($sql);
			$stmt->bindValue(1, "Renda");
			$stmt->execute();

			if ($stmt->rowCount() > 0) {

				$result = $stmt->fetchAll(PDO::FETCH_ASSOC);
				
				$valorRenda = array();
				
				foreach ($result as $key => $value) {
					$valorRenda[$key] = $value['quantiaTransacao'];
				}

				return $valorRenda;
			}
		}

		public function pegarGasto(){
			
			$sql = "SELECT * FROM transacao WHERE tipoTransacao = ?";

			$stmt = Connect::getCon()->prepare($sql);
			$stmt->bindValue(1, "Gasto");
			$stmt->execute();

			if ($stmt->rowCount() > 0) {

				$result = $stmt->fetchAll(PDO::FETCH_ASSOC);
				
				$valorRenda = array();
				
				foreach ($result as $key => $value) {
					$valorRenda[$key] = $value['quantiaTransacao'];
				}

				return $valorRenda;
			}
		}

		
	}

?>