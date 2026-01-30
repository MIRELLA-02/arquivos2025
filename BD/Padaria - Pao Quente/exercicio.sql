DROP DATABASE IF EXISTS padaria;
CREATE DATABASE padaria; 

USE padaria;
/*------------------------------*/
CREATE TABLE clientes(
	id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL,
    telefone INTEGER (11) NOT NULL,
    endereco VARCHAR (60) NOT NULL
 );
/*--------------------------------*/

CREATE TABLE encomendas (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    cliente_id INTEGER,
    produto_id INTEGER,
    data_retirada DATE,
    status VARCHAR (50) NOT NULL,
    quantidade INTEGER (50) NOT NULL,
    valor DECIMAL (10) NOT NULL,
    FOREIGN KEY (produto_id) REFERENCES produtos(id),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)   
);
/*--------------------------------*/
CREATE TABLE produtos(
   id INTEGER AUTO_INCREMENT PRIMARY KEY,
   preco DECIMAL (4) NOT NULL,
   nome VARCHAR(30) NOT NULL,
   categoria VARCHAR (20) NOT NULL,
   descricao VARCHAR (35) 
);

INSERT INTO clientes (id, nome, telefone, endereco)
VALUES (1, "Isabelle Borges", (19)99941-0931, "Rua Margarida Girassóis, n°90, Jardim Pirulito"),
(2, "Maria Eduarda Urbano", (19)99420-8745, "Rua Alecrins Dourados, n°30, Jardim América"),
(3, "Gabrielly Souza", (19)99731-0982, "Rua Flores da Vida, n°60, Jardim Lindo");

/*---------------------------------------*/
INSERT INTO produtos (id, nome, categoria, preco, descricao)
VALUES (1, "Bolo de Chocolate com Ninho", "Bolos", 90.00, "Serve para 20 pessoas"),
(2, "Salgadinhos de queijo, carne e salsicha", "Salgados", 110.00, "Serve para 80 pessoas"),
(3, "Torta de Frango com catupiry", "Tortas", 50.00, "Serve para 10 pessoas"),

/*-----------------------------------------------*/
INSERT INTO encomendas (id, cliente_id, produto_id, data_retirada, quantidade, valor, status)
VALUES (1, 1, 2, "2025-11-15", 1, "115.00", "Pendente"),
(2, 3, 1, "2025-09-01", 1, "50.00", "Entregue"),
(3, 2, 3, "2025-11-19", 1, "90.00", "Pendente");

/*-----------------------------------------*/
SELECT * FROM clientes WHERE id = 1;
SELECT * FROM produtos
WHERE id IN (
    SELECT produto_id
    FROM encomendas
    WHERE cliente_id = 1
);

/*--------------------------------*/
SELECT *
FROM encomendas
WHERE data_retirada = '2025-11-15' 
  AND status = 'Pendente';  
/*----------------------------------*/
SELECT produto_id, SUM(quantidade) AS total_encomendado
FROM encomendas
GROUP BY produto_id
ORDER BY total_encomendado DESC
LIMIT 1;
/*--------------------------------*/
SELECT id AS encomenda_id, cliente_id, produto_id, quantidade, valor,
       (quantidade * valor) AS valor_total
FROM encomendas;
/*----------------------------------*/
