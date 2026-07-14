<?php
 class Saldo{

 	private $totalRenda, $totalGasto, $totalSaldo;

 	public function getTotalRenda(){
 		return $this->totalRenda;
 	} 
 	public function setTotalRenda($value){
 		$this->totalRenda = $value;
 	}

 	public function getTotalGasto(){
 		return $this->totalGasto;
 	} 
 	public function setTotalGasto($value){
 		$this->totalGasto = $value;
 	}

 	public function getTotalSaldo(){
 		return $this->totalSaldo;
 	} 
 	public function setTotalSaldo($value){
 		$this->totalSaldo = $value;
 	}
 	
 }


?>