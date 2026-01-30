const express = require('express');
const cors = require('cors');

const clientesRoutes = require("./src/routes/clientes.routes");
const encomendasRoutes = require("./src/routes/encomendas.routes");
const produtosRoutes = require("./src/routes/produtos.routes");

const app = express();

app.use(express.json());
app.use(cors());

app.use(clientesRoutes);
app.use(encomendasRoutes);
app.use(produtosRoutes);

app.listen(3000, () => {
    console.log("Servidor Online");
});