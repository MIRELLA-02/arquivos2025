DROP DATABASE IF EXISTS loja;
CREATE DATABASE loja;

USE  loja;
/*------------------------------*/
CREATE TABLE clientes(
	id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL
    email VARCHAR (30),
);
/*------------------------------*/
CREATE TABLE pedidos(
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    cliente_id INTEGER,
    data_pedido DATETIME,
    status VARCHAR (30) NOT NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);
/*-------------------------------*/
INSERT INTO clientes (id, nome, email)
VALUES (1, "Margarete de Oliveira", "marga123@gmail.com"),
(2, "Maria Luisa Souza", "malusouzaa@gmail.com"),
(3, "Juliana Paiva Cilotti", "jucilotti@gmail.com");

SELECT * FROM clientes;
/*-----------------------------------*/
INSERT INTO pedidos (id, cliente_id, data_pedido, status)
VALUES (4, 1, "2025-09-09","Entregue"),
(5, 2, "2025-08-27", "Entregue"),
(6, 3, "2025-09-15", "Em processo");

SELECT * FROM pedidos;
/*-----------------------------------*/
UPDATE clientes
SET email = "mar893@gmailcom"
WHERE id = 1;
/*-----------------------------------*/
DELETE FROM pedidos WHERE  id = 3;