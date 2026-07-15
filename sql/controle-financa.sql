-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 15/07/2026 às 01:48
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.2.12

CREATE DATABASE IF NOT EXISTS controle-financa;

USE controle-financa;

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `controle-financa`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `transacao`
--

CREATE TABLE IF NOT EXISTS `transacao` (
  `idTransacao` int(11) NOT NULL,
  `nomeTransacao` text NOT NULL,
  `quantiaTransacao` float NOT NULL,
  `tipoTransacao` varchar(10) NOT NULL,
  `dataTransacao` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Despejando dados para a tabela `transacao`
--

INSERT INTO `transacao` (`nomeTransacao`, `quantiaTransacao`, `tipoTransacao`, `dataTransacao`) VALUES
('compra', 12, 'Renda', '2026-07-14'),
('agua', 350, 'Renda', '2026-07-13'),
('saldo', 2000, 'Renda', '2026-07-10'),
('saldo', 2500, 'Gasto', '2026-07-13'),
('rama', 300, 'Gasto', '2026-07-14'),
('Casola', 5000, 'Renda', '2026-07-14');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `transacao`
--
ALTER TABLE `transacao`
  ADD PRIMARY KEY (`idTransacao`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `transacao`
--
ALTER TABLE `transacao`
  MODIFY `idTransacao` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
