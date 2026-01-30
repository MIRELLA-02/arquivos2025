const pedidos = require("../data/pedido.data");


const listar = (req, res) => {
    res.status(200).send(pedidos).end();
};

const buscar = (req, res) => {
    const idPedidos = req.params.id;

    var ped = "não encontrado";

    pedidos.forEach((pedido, index) => {
        if (pedido.id === idPedidos) {
            ped = pedido;
            
        }
    });

    res.send(ped).end();
};
const cadastrar = (req, res) => {
    const pedidoNovo = req.body;
    pedidos.push(pedidoNovo);
    res.status(201).send("Pedido cadastrado com sucesso !").end();
};


const alterar = (req, res) => {
    const pedidoAlterado = req.body;

    var encontrei = false;

    pedidos.forEach((pedido, index) => {
        if (pedido.id === pedidoAlterado.id) {
            pedido[index] = pedidoAlterado;
            encontrei = true;
        }
    });

    if (encontrei === false) {
        res.status(404).end();
    } else {
        res.status(201).end();
    }
};

const atualizar = (req, res) => {
    const idPedido = req.params.id;
    const novosDados = req.body;

    var indice = -1;

    pedidos.forEach((pedido, index) => {
        if (pedido.id === idPedido) indice = index;
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
        Object.keys(novosDados).forEach((key) => {
            pedidos[indice][key] = novosDados[key];
        });
        res.status(204).end();
    }

};

module.exports = {
    listar,
    buscar,
    cadastrar,
    alterar,
    atualizar
};