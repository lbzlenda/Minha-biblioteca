const express = require('express');
const router = express.Router();
const db = require('../database'); // Sobe um nível para achar o database.js

// 1. cadastrar
router.post('/cadastrar', function(req, res) {
    const l = req.body;
    const sql = "INSERT INTO livros (nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status) VALUES (?,?,?,?,?,?,?)";
    db.prepare(sql).run(l.nome, l.autores, l.data_publicacao, l.qtd_paginas, l.num_edicao, l.categoria, l.status);
    res.send("Livro cadastrado!");
});

// 2. atualizar
router.put('/editar/:id', function(req, res) {
    const d = req.body;
    db.prepare("UPDATE livros SET nome = ?, status = ? WHERE id = ?").run(d.nome, d.status, req.params.id);
    res.send("Livro editado!");
});

// 3. apagar
router.delete('/apagar/:id', function(req, res) {
    db.prepare("DELETE FROM livros WHERE id = ?").run(req.params.id);
    res.send("Livro excluído!");
});

// 4. listar Tudo e 5. Buscar por nome
router.get('/lista', function(req, res) {
    const busca = req.query.nome;
    if (busca) {
        const resultado = db.prepare("SELECT * FROM livros WHERE nome LIKE ?").all('%' + busca + '%');
        return res.json(resultado);
    }
    res.json(db.prepare("SELECT * FROM livros").all());
});

// 6. Estoque (Agrupado)
router.get('/estoque', function(req, res) {
    const dados = db.prepare("SELECT nome, num_edicao, COUNT(*) as total FROM livros GROUP BY nome, num_edicao").all();
    res.json(dados);
});

module.exports = router;