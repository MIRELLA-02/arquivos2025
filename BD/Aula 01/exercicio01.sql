DROP DATABASE IF EXISTS biblioteca;
CREATE DATABASE biblioteca; /* CRIA UMA BASE DE DADOS DA BIBLIOTECA */

USE biblioteca;
/*------------------------------*/
CREATE TABLE usuarios(
	id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (100) NOT NULL,
    email VARCHAR (100) NOT NULL,
    nascimento DATE
 );
/*--------------------------------*/
CREATE TABLE livros (
   id INTEGER AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR (100) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    publicacao INTEGER
);
/*--------------------------------*/
CREATE TABLE emprestimos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    usuario_id integer,
    livro_id INTEGER,
    data_emprestimo DATE,
    data_devolucao DATE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (livro_id) REFERENCES livros(id)   
);

INSERT INTO usuarios (id, email, nascimento, nome)
VALUES (1, "Mirella Brolezi", "mirella.brolezi@portalsesisp.org.br", 2009-04-02),
(2, "Maria Eduarda Urbano", "maria.urbano@portalsesisp.org.br", 2009-05-07),
(3, "Gabrielly Souza", "gzouza5@portalsesisp.org.br", 2008-12-05);
/*-------------------------------------------------------------------*/
SELECT * FROM usuarios;
/*---------------------*/
SELECT * FROM usuarios WHERE id = 2;
/*----------------------------------*/
INSERT INTO livros (id, titulo, autor, publicacao)
VALUES (1, "O lado feio do amor", "Collen Hoover", 2014),
(2, "O Amigo Imaginário","Stephen Chbosky", 2019),
(3, "Dom  Casmurro", "Machado de Assis", 1999);
/*-----------------------------------------------------------*/
SELECT * FROM livros;
/*--------------------*/
SELECT titulo,publicacao FROM livros WHERE  id = 3;
/*-----------------------------------------------*/
INSERT INTO emprestimos (usuario_id, livro_id, data_emprestimo, data_devolucao)
VALUES (1,2, "2025-08-18", "2025-08-30"),
( 3,2, "2025-08-26", "2025-09-09");
/*------------------------------------------*/
SELECT * FROM emprestimos;
/*-------------------------*/
SELECT id, data_emprestimo FROM emprestimos;
/*----------------------------------------------------*/
UPDATE emprestimos
SET data_devolucao = "2025-09-12"
WHERE id = 2;
/*-------------------------------*/
SELECT * FROM emprestimos WHERE id = 2;
/*---------------------------------------*/
DELETE FROM livros WHERE  id = 3;
/*----------------------------------*/
SELECT * FROM livros;
/*------------------------*/
DELETE FROM livros WHERE  id = 3;
