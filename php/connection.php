<?php 


class Connect {
	
	public static $instancia;

	public static function getCon(){
		
		if(!isset(self::$instancia)){
		
			self::$instancia = new PDO('mysql:host=localhost;dbname=controle_financa','root','root'); 
		}
		
		return self::$instancia;
	}
}

?>
