<?php 

class Connect {
	
	public static $instancia;

	public static function connection_BD(){

		$con = new PDO('mysql:host=localhost;dbname=controle-financa','root',''); 

		

	}
}

?>
