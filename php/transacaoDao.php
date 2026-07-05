<?php

class TransacaoDao{

	/*Outros métodos*/
	public function insert(Transacao $ts){
		//echo $ts->getNome();
		/*
		$sql = "INSERT INTO transacao (nomeTransacao,quantiaTransacao,tipoTransacao,dataTransacao) 
		VALUES (?,?,?,?)";
		$stmt = Connect::getCon()->prepare($sql);
		$stmt->bindValue(1, $nome);
		$stmt->bindValue(2, $qtd);
		$stmt->bindValue(3, $tipo);
		$stmt->bindValue(4, $data);
		$stmt->execute();
		*/
	}

	public function read(Transacao $ts){

	}
}

?>