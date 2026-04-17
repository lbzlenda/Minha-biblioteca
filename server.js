const express = require('express');
const app = express();

// para o servidor entender JSON
app.use(express.json());

// importando as rotas (elas estão dentro de src/routes)
const rotasLivros = require('./src/routes/livros');
const rotasUsuarios = require('./src/routes/usuarios');
const rotasEmprestimos = require('./src/routes/emprestimos');

// configurando os caminhos das rotas
app.use('/livros', rotasLivros);
app.use('/usuarios', rotasUsuarios);
app.use('/emprestimos', rotasEmprestimos);

// mensagem simples de teste
app.get('/', function(req, res) {
    res.send("Servidor da Biblioteca rodando!");
});

app.listen(3000, function() {
    console.log("Servidor ligado na porta 3000");
});