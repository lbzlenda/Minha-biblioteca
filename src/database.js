const Database = require('better-sqlite3');
const db = new Database('./database.db'); 

db.exec(`
  CREATE TABLE IF NOT EXISTS livros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT, autores TEXT, data_publicacao TEXT,
    qtd_paginas INTEGER, num_edicao INTEGER, categoria TEXT, status TEXT
  );

  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT, cpf TEXT UNIQUE, telefone TEXT, email TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS emprestimos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_livro INTEGER, id_usuario INTEGER,
    data_emprestimo TEXT, data_vencimento TEXT, status TEXT
  );
`);

module.exports = db;