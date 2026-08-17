<?php

class Transacao{
	private $id, $nome, $qtd, $data, $tipo;

	/*Getters e Setters*/

	public function getId(){
		return $this->id;
	}
	
	public function setId($value){
		$this->id = $value;
	}

	public function getNome(){
		return $this->nome;
	}
	public function setNome($value){
		$this->nome = $value;
	}

	public function getQtd(){
		return $this->qtd;
	}
	public function setQtd($value){
		$this->qtd = $value;
	}

	public function getTipo(){
		return $this->tipo;
	}
	public function setTipo($value){
		$this->tipo = $value;
	}

	public function getData(){
		return $this->data;
	}
	public function setData($value){
		$this->data = $value;
	}

	


}
?>