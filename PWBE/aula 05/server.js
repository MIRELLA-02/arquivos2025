const express = require("express"); //Importa um modulo
const cors = require ("cors");

const ClientesRoutes = require("./src/routes/clientes.routes");

const app = express();

app.use(express.json()); //Habilita comunicação via JSON
app.use(cors()); //Habilita requisição local

//Importar as rotas configuradas
app.use(ClientesRoutes);


app.listen(3000, () => {
    console.log("Servidor online na porta 3000");
});
