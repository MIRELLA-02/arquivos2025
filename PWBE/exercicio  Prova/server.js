const express = require("express"); //Importa um modulo
const cors = require ("cors");

const ClienteRoutes = require("./src/routes/cliente.routes");
const PedidoRoutes = require("./src/routes/pedido.routes");
const ProdutoRoutes = require("./src/routes/produto.routes");

const app = express();

app.use(express.json()); //Habilita comunicação via JSON
app.use(cors()); //Habilita requisição local

//Importar as rotas configuradas
app.use(ClienteRoutes);
app.use(PedidoRoutes);
app.use(ProdutoRoutes);

app.listen(3000, () => {
    console.log("Servidor online na porta 3000");
});