const express = require('express');
const router = express.Router();
const db = require('../database');

// 1. cadastrar
router.post('/novo', function(req, res) {
    const u = req.body;
    db.prepare("INSERT INTO usuarios (nome, cpf, telefone, email) VALUES (?,?,?,?)").run(u.nome, u.cpf, u.telefone, u.email);
    res.send("Usuário ok!");
});

// 2. buscar por CPF
router.get('/buscar/:cpf', function(req, res) {
    const user = db.prepare("SELECT * FROM usuarios WHERE cpf = ?").get(req.params.cpf);
    res.json(user || { erro: "Não encontrado" });
});

// 3. deletar
router.delete('/deletar/:id', function(req, res) {
    db.prepare("DELETE FROM usuarios WHERE id = ?").run(req.params.id);
    res.send("Usuário removido!");
});

module.exports = router;