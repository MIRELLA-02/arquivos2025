const produtos = require("../data/produto.data");

const listar = (req, res) => {
    res.status(200).send(produtos).end();
};

const buscar = (req, res) => {
    const idProdutos = req.params.id;

    var pro = "não encontrado";

    produtos.forEach((produto, index) => {
        if (produto.id === idProdutos) {
            pro = produto;
        }
    });

    res.send(pro).end();
};
const cadastrar = (req, res) => {
    const produtoNovo = req.body;
    produtos.push(produtoNovo);
    res.status(201).send("Produto cadastrado com sucesso !").end();
};

const apagar = (req, res) => {
    const idProduto = req.params.id;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if (produto.id === idProduto) {
            indice = index;
        }
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
        produtos.splice(indice, 1);
        res.status(204).end();
    }
};

const alterar = (req, res) => {
    const produtoAlterado = req.body;

    var encontrei = false;

    produtos.forEach((produto, index) => {
        if (produto.id === produtoAlterado.id) {
            produto[index] = produtoAlterado;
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
    const idProduto = req.params.id;
    const novosDados = req.body;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if (produto.id === idProduto) indice = index;
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
        Object.keys(novosDados).forEach((key) => {
            produtos[indice][key] = novosDados[key];
        });
        res.status(204).end();
    }

};

module.exports = {
    listar,
    buscar,
    cadastrar,
    apagar,
    alterar,
    atualizar
};