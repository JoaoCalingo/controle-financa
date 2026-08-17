<?php
require_once './transacao.php';

class Preparar{

    public function forQtd($valor){
        
        $padrao = "/^[0-9]+$/";

        if (preg_match($padrao, $valor)) {
            return 'valido';
        }else{
            return 'invalido';
        }
    }

    public function settar(){
        $ts = new Transacao();
        $ts->setId($_POST['idTransacao']);
        $ts->setNome($_POST['nameTransacao']);
        $ts->setQtd($_POST['qtdTransacao']);
        $ts->setTipo($_POST['tipoTransacao']);
        $ts->setData($_POST['datatransacao']);

        return $ts;
    }
}

?>