<?php
require_once './transacaoDao.php';

class Banco
{
    public function cadastrarTransacao(Transacao $ts){
        $td = new TransacaoDao();
        return $td->insert($ts);
    }

    public function requisicaoTabela(){
        $td = new TransacaoDao();
        return $td->read();
    }

   
}

?>