DROP DATABASE IF EXISTS teste;
CREATE DATABASE teste;

USE teste;
/*----------------------*/
CREATE TABLE aluno (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL,
    email VARCHAR (100)
);
/*----------------------*/
CREATE TABLE matriculas (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    aluno INTEGER,
    curso INTEGER,
    data_matricula DATE,
    FOREIGN KEY (aluno) REFERENCES aluno(id)
);

