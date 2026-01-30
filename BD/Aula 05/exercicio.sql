SELECT SUM(preco) AS faturamento_total FROM locacoes; 
/*-------------------------------------------*/
SELECT SUM(preco) AS faturamento_total
FROM locacoes
WHERE status = "entregue";
/*----------------------------*/
SELECT 
AVG(preco) AS "preco_medio"
FROM filmes
WHERE categoria = "Comédia";
/*-------------------------*/
SELECT AVG(preco) AS faturamento_total 
FROM locacoes
WHERE status = "Pendente";
/*-------------------------*/
SELECT COUNT(*) AS total_filmes FROM filmes;
/*-----------------------------*/
SELECT COUNT(*) AS total_locacoes
FROM locacoes
WHERE year (data_locacao) = "2025";
/*--------------------------------*/
SELECT MAX(preco) AS maior_preco FROM filmes;
/*---------------------------------*/
SELECT MAX(data_locacao) AS maior_quantidade FROM locacoes;
/*----------------------------------*/
SELECT MIN(preco) AS menor_preco 
FROM filmes
WHERE categoria = "Terror";
/*---------------------------*/
SELECT MIN(data_locacao) AS locacoes_mais_antigo FROM locacoes;
/*----------------------------------------------------*/
SELECT CONCAT(cliente_id, "-", filme_id) FROM locacoes;
/*---------------------------------*/
SELECT CONCAT(cliente_id, "-", filme_id, data_locacao) FROM locacoes;
/*----------------------------------------------------*/
SELECT nome, LENGTH(nome) AS caracter_nome FROM clientes;
/*----------------------------------*/
SELECT titulo, LENGTH(titulo) AS tamanho_titulo 
FROM filmes
WHERE LENGTH(titulo) > 15;
/*-----------------------------*/
SELECT LOWER(titulo) AS titulo_minusculo FROM filmes;
/*--------------------------------------------*/
SELECT LOWER(nome) AS nome_minusculo FROM clientes;
/*----------------------------------------*/
SELECT ROUND(preco) AS preco_inteiro FROM filmes;
/*-------------------------------------*/
SELECT ROUND(preco, 1) AS valor_decimal FROM locacoes;
/*-----------------------------------*/
SELECT preco, POW(preco, 2) AS preco_ao_quadrado FROM filmes;
/*-----------------------------------------------*/
SELECT id, POW(2, id) AS dois_elevado_id FROM clientes;
/*-------------------------------------------*/
SELECT id, MOD(id, 2) AS par_ou_impar FROM clientes;
/*--------------------------------------*/
SELECT id, MOD(id, 3) AS resto_div_3 FROM filmes;
/*---------------------------------------*/
SELECT NOW() AS data_hora_atual;
/*----------------------------*/
SELECT * FROM locacoes WHERE data_locacao < CURDATE();
/*--------------------------------*/
SELECT data_locacao, DAY(data_locacao) AS dia FROM locacoes;
/*-------------------------------*/
SELECT data_locacao FROM locacoes
WHERE MONTH(data_locacao) = 01;