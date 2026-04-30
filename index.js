const express = require("express");
const app = express();

// Rota inicial
app.get("/", function (req, res) {
    res.send("<h1>Bem vindo ao meu site!</h1>");
});

// Rota de produtos
app.get("/produtos", function (req, res) {
    res.send("<h1>Lista de Produtos!</h1>");
});

// Rota com parâmetro
app.get("/consulta/:parametro", function (req, res) {
    res.send("retorno consulta: " + req.params.parametro);
});

// Rota de cadastro
app.get("/cadastro/:nome", function (req, res) {
    var nome = req.params.nome;

    if (nome) {
        res.send("<h1>Produto " + nome + " criado!</h1>");
    } else {
        res.send("Produto criado!");
    }
});

// Inicialização do servidor
app.listen(process.env.PORT || 3000, function (erro) {
    if (erro) {
        console.log("Erro ao iniciar.");
    } else {
        console.log("Servidor iniciado.");
    }
});