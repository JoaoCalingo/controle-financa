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

    public function pesquisa($valor){
        $td = new TransacaoDao();
        return $td->pesca($valor);
    }

    public function deletar($valor){
        $td = new TransacaoDao();
        return $td->delete($valor);
    }

    public function view($valor){
        $td = new TransacaoDao();
        return $td->view($valor);
    }

   
}

?>