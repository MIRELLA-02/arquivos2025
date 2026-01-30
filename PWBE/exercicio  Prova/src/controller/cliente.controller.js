const clientes = require("../data/cliente.data");

const listar = (req, res) => {
    res.status(200).send(clientes).end();
};


const cadastrar = (req, res) => {
    const clienteNovo = req.body;
    clientes.push(clienteNovo);
    res.status(201).send("Cliente cadastrado com sucesso !").end();
};


const buscar = (req, res) => {
    const idClientes = req.params.cpf;

    var cli = "não encontrado";

    clientes.forEach((cliente, index) => {
        if (cliente.cpf === idClientes) {
            cli = cliente;
        }
    });

    res.send(cli).end();
};


module.exports = {
    buscar,
    cadastrar,
    listar
};