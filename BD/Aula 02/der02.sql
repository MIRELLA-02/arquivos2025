CREATE DATABASE concessionariami; /* CRIA UMA BSE DE DADOS */

USE  concessionariami;

CREATE TABLE clientes (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL,
    cpf INTEGER
);

CREATE TABLE veiculos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    modelo VARCHAR (40) NOT NULL,
    placa VARCHAR (20),
    categoria VARCHAR (20)
);

CREATE TABLE contratos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    cliente_id INTEGER,
    veiculo_id INTEGER,
    data_inicio DATETIME,
    data_fim DATETIME,
    valor FLOAT,
     FOREIGN KEY (cliente_id) REFERENCES clientes(id),
     FOREIGN KEY (veiculo_id) REFERENCES veiculos(id)
);

CREATE TABLE manutencoes(
id INTEGER AUTO_INCREMENT PRIMARY KEY,
veiculo_id INTEGER,
tipo VARCHAR (50),
data DATETIME,
observacao VARCHAR (40),
FOREIGN KEY (veiculo_id) REFERENCES veiculos(id)
);

INSERT INTO clientes (id, nome, cpf)
VALUES (1, "Fulana Paiva da Silva", "33584918207");

SELECT * FROM clientes;

INSERT INTO veiculos (id, modelo, placa, categoria)
VALUES (1, "HRVI", "PZC6123", "A");

SELECT * FROM veiculos;

INSERT INTO contratos (id, cliente_id, veiculo_id, data_inicio, data_fim, valor)
VALUES (1, 1, 1, "2025-08-02", "2026-08-02", "80.000,00");

SELECT * FROM contratos;

INSERT INTO manutencoes (id, veiculo_id, tipo, data, observacao)
VALUES (2, 1, "simples", "2025-08-31", "Realizar troca do pneu");

SELECT * FROM manutencoes;

USE concessionariami;
SELECT * FROM clientes WHERE id = 1; 

USE concessionariami;
SELECT * FROM veiculos WHERE id = 1;

USE concessionariami;
SELECT * FROM contratos WHERE id = 1;

USE concessionariami;
SELECT * FROM manutencoes WHERE id = 2;