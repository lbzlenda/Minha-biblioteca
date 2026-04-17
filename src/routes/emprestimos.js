const express = require('express');
const router = express.Router();
const db = require('../database');

// 1. registrar
router.post('/registrar', function(req, res) {
    const e = req.body;
    db.prepare("INSERT INTO emprestimos (id_livro, id_usuario, data_emprestimo, data_vencimento, status) VALUES (?,?,?,?,?)")
      .run(e.id_livro, e.id_usuario, e.data_emprestimo, e.data_vencimento, e.status);
    res.send("Empréstimo salvo!");
});

// 2. listar todos (ordenado)
router.get('/todos', function(req, res) {
    const lista = db.prepare("SELECT * FROM emprestimos ORDER BY data_emprestimo DESC").all();
    res.json(lista);
});

// 3. atualizar status
router.put('/status/:id', function(req, res) {
    db.prepare("UPDATE emprestimos SET status = ? WHERE id = ?").run(req.body.status, req.params.id);
    res.send("Status atualizado!");
});

module.exports = router;