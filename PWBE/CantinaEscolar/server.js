const express = require('express');
const cors = require('cors');

const alunosRoutes= require("./src/routes/alunos.routes");
const pedidosRoutes = require("./src/routes/pedidos.routes");
const produtosRoutes = require("./src/routes/produtos.routes");

const app = express();

app.use(express.json());
app.use(cors());

app.use(alunosRoutes);
app.use(pedidosRoutes);
app.use(produtosRoutes);

app.listen(3000, () => {
    console.log("Servidor Online");
});