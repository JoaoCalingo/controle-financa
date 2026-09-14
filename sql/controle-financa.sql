CREATE DATABASE IF NOT EXISTS controle_financa;

USE controle_financa;

CREATE TABLE IF NOT EXISTS transacao (
    idTransacao INT NOT NULL AUTO_INCREMENT,
    nomeTransacao VARCHAR(255),
    quantiaTransacao DECIMAL(10,2),
    tipoTransacao VARCHAR(10),
    dataTransacao DATE,
    PRIMARY KEY (idTransacao)
);

INSERT INTO transacao 
(nomeTransacao, quantiaTransacao, tipoTransacao, dataTransacao) 
VALUES
('compra', 12, 'Renda', '2026-07-14'),
('agua', 350, 'Renda', '2026-07-13'),
('saldo', 2000, 'Renda', '2026-07-10'),
('saldo', 2500, 'Gasto', '2026-07-13'),
('rama', 300, 'Gasto', '2026-07-14'),
('Casola', 5000, 'Renda', '2026-07-14');
