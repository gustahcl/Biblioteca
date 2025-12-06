CREATE DATABASE IF NOT EXISTS biblioteca_db;
USE biblioteca_db;

CREATE TABLE IF NOT EXISTS livros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    isbn VARCHAR(13) UNIQUE NOT NULL,
    ano_publicacao INT NOT NULL,
    disponivel BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO livros (titulo, autor, isbn, ano_publicacao, disponivel) VALUES
('Dom Casmurro', 'Machado de Assis', '9788535910663', 1899, TRUE),
('Memórias Póstumas de Brás Cubas', 'Machado de Assis', '9788572327892', 1881, TRUE),
('O Alienista', 'Machado de Assis', '9788572328356', 1882, FALSE),
('A Moreninha', 'Joaquim Manuel de Macedo', '9788572328363', 1844, TRUE),
('Iracema', 'José de Alencar', '9788572328370', 1865, TRUE),
('O Cortiço', 'Aluísio Azevedo', '9788572328387', 1890, TRUE);

SELECT * FROM livros;