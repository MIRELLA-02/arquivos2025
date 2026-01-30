DROP DATABASE IF EXISTS confeitaria;
DROP DATABASE IF EXISTS confeitaria;
CREATE DATABASE confeitaria;
USE confeitaria;

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(20) UNIQUE NOT NULL,
    telefone VARCHAR(15)
);


CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    data_pedido DATE NOT NULL,    
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);


