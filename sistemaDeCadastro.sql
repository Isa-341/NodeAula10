CREATE DATABASE cadastroDeUsuarios;
USE cadastroDeUsuarios;
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY kEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);