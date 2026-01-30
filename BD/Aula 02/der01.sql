DROP DATABASE IF EXISTS escola;
CREATE DATABASE escola; /* CRIA UMA BSE DE DADOS */


USE  escola;
/*------------------------------*/
CREATE TABLE professores(
	id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL,
    telefone VARCHAR (150),
    email VARCHAR (30)
);

CREATE TABLE disciplinas (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR (50) NOT NULL,
    professor_id INTEGER
);

CREATE TABLE turmas (
    nome VARCHAR (50) NOT NULL,
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    periodo VARCHAR (30)
);

CREATE TABLE possui (
    turma_id INTEGER,
    disciplina_id INTEGER,
    FOREIGN KEY (turma_id) REFERENCES turmas(id),
    FOREIGN KEY (disciplina_id) REFERENCES disciplinas(id)
);

INSERT INTO professores (id, nome, telefone, email)
VALUES (1, "Mirella Brolezi", "(19)99999-32", "mirellabrolezi@gmail.com");

SELECT * FROM professores;

INSERT INTO disciplinas (id, nome, professor_id)
VALUES (1, "Matematica", 1);

SELECT * FROM disciplinas;

INSERT INTO turmas (nome, id, periodo)
VALUES ("Segundo ano", 1, "Tarde");

SELECT * FROM turmas;

USE escola;
SELECT * FROM disciplinas WHERE id = 1; 

USE escola;
SELECT * FROM professores WHERE id = 1;

USE escola;
SELECT * FROM turmas WHERE id = 1;
