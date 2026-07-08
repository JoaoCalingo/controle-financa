<?php 
    require_once './connection.php';
    require_once './prepare.php';
    require_once './transacao.php';
    require_once './bancoDao.php';
    // Onde vamos tratrar os dados

    $prepare = new Preparar();

    //echo $_POST['nameTransacao'];

    //if pra validar os Dados do POST
    /*
    switch () {

    }
    */
    if ($prepare->forNome($_POST['nameTransacao']) == 'valido' && $prepare->forQtd($_POST['qtdTransacao']) == 'valido') {
        
        //Pegar os POST e colocar no set
        $ts = $prepare->settar();

        //podemos mandar para o banco de dados
        $banco = new Banco();
        $retorno = $banco->cadastrarTransacao($ts);
        
        print_r($retorno);
        //Enviar requisicao para o JS
        //echo json_encode($retorno); // enviar array
    }
    

    function transfor(){
        $a = array();    
        $a[] = $_POST['nameTransacao'];
        $a[] = $_POST['qtdTransacao'];
        $a[] = $_POST['tipoTransacao'];
        $a[] = $_POST['datatransacao'];
        return $a;
    }



?>