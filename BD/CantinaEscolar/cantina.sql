DROP DATABASE IF EXISTS cantina;
CREATE DATABASE cantina;

USE cantina;
/*----------------------*/
CREATE TABLE alunos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL,
    turma VARCHAR (100)
);
/*----------------------*/
CREATE TABLE produtos (
id INTEGER AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR (60) NOT NULL,
valor DECIMAL
);

/*----------------------*/
CREATE TABLE pedidos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    data DATE,
    quantidade INTEGER,
    id_aluno INTEGER,
    id_produto INTEGER,
    FOREIGN KEY (id_aluno) REFERENCES alunos(id),
    FOREIGN KEY (id_produto) REFERENCES produtos(id)
);

/*-------------------*/
INSERT INTO alunos (id, nome, turma)
VALUES (1, "Maria Eduarda Urbano", "3 EM"),
(2, "Gabrielly Souza", "2 EF"),
(3, "Isabelle Borges", "3 EM");
/*----------------------------*/
INSERT INTO produtos(id, nome, valor)
VALUES (1, "Salgado de Carne", "8,00"),
(2, "Lanche Natural", "10,00"),
(3, "Coca-cola", "5,00"),
(4, "Salada de Frutas", "6,00");
/*----------------------------*/
INSERT INTO pedidos (id, data, quantidade, id_aluno, id_produto)
VALUES (1, "2025-11-28", 2,4, 3),
(2, "2025-11-28", 4, 1, 5),
(3, "2025-11-28", 1, 5, 1);
/*-------------------------*/
SELECT p.nome, SUM(pe.quantidade) AS pedidos_total 
FROM produtos p 
INNER JOIN pedidos pe ON p.id = pe.id_produto 
GROUP BY p.nome;
/*-------------------------*/
SELECT a.nome, SUM(p.valor * pe.quantidade) AS gasto_total 
FROM alunos a 
INNER JOIN pedidos pe ON a.id = pe.id_aluno 
INNER JOIN produtos p ON pe.id_produto = p.id 
GROUP BY a.nome;
/*-----------------------*/
SELECT SUM(p.valor * pe.quantidade) AS faturamento 
FROM produtos p 
INNER JOIN pedidos pe ON p.id = pe.id_produto;
/*------------------------------------*/
