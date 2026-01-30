DROP DATABASE IF EXISTS biblioteca;
CREATE DATABASE biblioteca; 

USE biblioteca;
/*------------------------------*/
CREATE TABLE usuarios(
	id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (100) NOT NULL,
    email VARCHAR (100)
 );
/*--------------------------------*/
CREATE TABLE livros (
   id INTEGER AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR (100) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    ano INTEGER
);
/*--------------------------------*/
CREATE TABLE emprestimos (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    usuario_id integer,
    livro_id INTEGER,
    data_retirada DATE,
    data_devolucao DATE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (livro_id) REFERENCES livros(id)   
);
/*-----------------------------------------------*/
INSERT INTO usuarios (id, nome, email)
VALUES (1, "Juliete Queiroz", "juqueiroz@gmail.com"),
(2, "Mirella Brolezi", "mibrolezi@gmail.com"),
(3, "Leticia Costa", "costale02@gmail.com");

SELECT * FROM usuarios;
/*---------------------*/
INSERT INTO livros (id, titulo, autor, ano)
VALUES (4, "Critica da Razao Pura", "Immanuel Kant", 1781),
(5, "O Amigo Imaginário","Stephen Chbosky", 2019),
(6, "Dom  Casmurro", "Machado de Assis", 1999);

SELECT * FROM livros;
/*--------------------*/
INSERT INTO emprestimos (id, usuario_id, livro_id, data_retirada, data_devolucao)
VALUES (7, 1, 4, "2025-09-15", default),
( 8, 2, 5, "2025-08-10", default),
( 9, 3, 6, "2025-08-04", default);

SELECT * FROM emprestimos;
/*------------------------------------------*/
UPDATE emprestimos
SET data_devolucao = "2025-09-15"
WHERE id = 9;
