<?php 
    //importar os documentos necessarios
    require_once './prepare.php';
    require_once './bancoDao.php';

    // Onde vamos tratrar os dados
    $prepare = new Preparar();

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
        $return = $banco->cadastrarTransacao($ts);

        $return[] = $banco->requisicaoTabela();
        echo json_encode($return); // enviar para JS como array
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