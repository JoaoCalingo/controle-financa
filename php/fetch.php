<?php 
    //importar os documentos necessarios
    require_once './prepare.php';
    require_once './bancoDao.php';

    // Onde vamos tratrar os dados
    $prepare = new Preparar();

    //if pra validar os Dados do POST
    if ($prepare->forNome($_POST['nameTransacao']) == 'valido' && $prepare->forQtd($_POST['qtdTransacao']) == 'valido') {
        
        //Pegar os POST e colocar no set
        $ts = $prepare->settar();

        //podemos mandar para o banco de dados
        $banco = new Banco();
        $return = $banco->cadastrarTransacao($ts);

        echo json_encode($return); // enviar para JS como array
    }else{
        
        $req = ['status' => 'error', 'msg' => 'Erro ao Cadastrar'];
        echo json_encode($req);
    }
?>