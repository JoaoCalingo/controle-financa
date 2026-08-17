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

    public function visualizar($valor){
        $td = new TransacaoDao();
        return $td->view($valor);
    }

    public function editar(Transacao $ts){
        $td = new TransacaoDao();
        return $td->edit($ts);
    }

   
}

?>