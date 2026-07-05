<?php

class TransacaoDao{

	/*Outros métodos*/
	public function insert(Transacao $ts){
		
		$sql = "INSERT INTO transacao (nomeTransacao,quantiaTransacao,tipoTransacao,dataTransacao) 
		VALUES (?,?,?,?)";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $ts->getNome());
		$stmt->bindValue(2, $ts->getQtd());
		$stmt->bindValue(3, $ts->getTipo());
		$stmt->bindValue(4, $ts->getData());
		
		//$stmt->execute();
		//var_dump($stmt->execute());
		//var_dump($stmt->rowCount());
		
		if ($stmt->execute()) {

			$sql1 = "SELECT * FROM transacao WHERE 
			nomeTransacao = ? AND quantiaTransacao = ? AND 
			tipoTransacao = ? AND dataTransacao = ?";

			$stmt1 = Connect::getCon()->prepare($sql1);
			$stmt1->bindValue(1, $ts->getNome());
			$stmt1->bindValue(2, $ts->getQtd());
			$stmt1->bindValue(3, $ts->getTipo());
			$stmt1->bindValue(4, $ts->getData());
			$stmt1->execute();

			if ($stmt1->rowCount() == 1) {
				return $stmt1->fetchAll(PDO::FETCH_ASSOC);
			}
		}
		
	}

	public function read(){
		$sql = "SELECT * FROM transacao ";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->execute();

		//var_dump($stmt->rowCount());
		if ($stmt->rowCount() > 0) {
			return $stmt->fetchAll(PDO::FETCH_ASSOC);
		}
	}

	public function delete($id){
		$sql = "DELETE FROM transacao WHERE idTransacao = ?";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $id);
		if ($stmt->execute()) {

			$sql1 = "SELECT * FROM transacao WHERE idTransacao = ?";

			$stmt1 = Connect::getCon()->prepare($sql1);
			$stmt1->bindValue(1, $id);
			$stmt1->execute();

			if ($stmt1->rowCount() == 0) {
				return "Eliminado com sucesso";
			}else{
				return "Erro ao Eliminar";
			}
		}else{

			return "Erro !!!";
		}
	}

	public function consulta($id){
		$sql1 = "SELECT * FROM transacao WHERE idTransacao = ?";

			$stmt1 = Connect::getCon()->prepare($sql1);
			$stmt1->bindValue(1, $id);
			$stmt1->execute();

			if ($stmt1->rowCount() == 0) {
				return "Eliminado com sucesso";
			}else{
				return "Erro ao Eliminar";
			}
	}
}

?>