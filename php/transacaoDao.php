<?php
require_once './connection.php';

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

		if ($stmt->execute()) {
			//sucesso
			$req = ['status' => 'sucesso', 'msg' => 'Transação Cadastrada'];
			return $req;
		}
		// erro
		$req = ['status' => 'error', 'msg' => 'Erro ao Cadastrar'];
		return $req;
	}

	public function edit(Transacao $ts){
		$sql = "UPDATE transacao 
		SET nomeTransacao = ? , quantiaTransacao = ? , tipoTransacao = ? , dataTransacao = ? 
		WHERE idTransacao = ?";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $ts->getNome());
		$stmt->bindValue(2, $ts->getQtd());
		$stmt->bindValue(3, $ts->getTipo());
		$stmt->bindValue(4, $ts->getData());
		$stmt->bindValue(5, $ts->getId());

		if ($stmt->execute()) {
			//sucesso
			$req = ['status' => 'sucesso', 'msg' => 'Sucesso ao Editar'];
			return $req;
		}
		// erro
		$req = ['status' => 'error', 'msg' => 'Erro ao Editar'];
		return $req;
	}

	public function read(){
		$sql = "SELECT * FROM transacao";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->execute();

		//var_dump($stmt->rowCount());
		if ($stmt->rowCount() > 0) {
			$result = $stmt->fetchAll(PDO::FETCH_ASSOC);
			return $result;
		}else{
			$req = ['status' => 'error', 'msg' => 'Não exite Transação'];
			return $req;
		}
	}

	public function view($id){
		$sql = "SELECT * FROM transacao WHERE idTransacao = ?";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $id);
		$stmt->execute();

		if ($stmt->rowCount()) {
			$result = $stmt->fetchAll(PDO::FETCH_ASSOC);
			return $result;
		}
	}

	public function pesca($valor){
		$sql = "SELECT * FROM transacao WHERE nomeTransacao LIKE ?";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $valor);
		$stmt->execute();

		//var_dump($stmt->rowCount());
		if ($stmt->rowCount() > 0) {
			$result = $stmt->fetchAll(PDO::FETCH_ASSOC);
			return $result;
		}else{
			$req = ['status' => 'error', 'msg' => 'Não exite Transação'];
			return $req;
		}
	}

	public function delete($id){
		$sql = "DELETE FROM transacao WHERE idTransacao = ?";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $id);
		if ($stmt->execute()) {

			$req = ['status' => 'sucesso', 'msg' => 'Transação Eliminada'];
			return $req;
		}
		// erro
		$req = ['status' => 'error', 'msg' => 'Erro ao Eliminar'];
		return $req;
	}

}

?>