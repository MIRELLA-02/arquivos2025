DROP DATABASE IF EXISTS locadora;
CREATE DATABASE locadora; 

USE locadora;

CREATE TABLE locacoes (
  id INT PRIMARY KEY,
  cliente_nome VARCHAR(100),
  filme VARCHAR(100),
  categoria VARCHAR(50),
  valor DECIMAL(10,2),
  data_locacao DATE,
  status VARCHAR(20)
);

/*---------------------------*/

SELECT * FROM locacoes WHERE status = "pendente";
/*------------------------------------------*/
SELECT * FROM locacoes WHERE status = "entregue"
OR status = "pendente";
/*------------------------------------------*/
SELECT * FROM locacoes WHERE categoria = "Acao"
AND status = "entregue";
/*------------------------------------------*/
SELECT * FROM locacoes WHERE filme LIKE "%Veloz%";
/*------------------------------------------*/
SELECT * FROM locacoes WHERE categoria IN ("Comédia", "Terror", "Animação");
/*------------------------------------------*/
SELECT * FROM locacoes WHERE data_locacao BETWEEN "2025-01-01" AND "2025-01-31";
/*------------------------------------------*/
SELECT * FROM locacoes ORDER BY data_locacao ASC;
/*------------------------------------------*/
SELECT * FROM clientes_loja
ORDER BY id
LIMIT 11 OFFSET 20;
/*--------------------------------------*/
SELECT 
cliente_nome AS "Nome Completo",
filme AS "Filme"
FROM locacoes;
/*--------------------------------------*/