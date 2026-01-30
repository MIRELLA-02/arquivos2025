const db = require("../data/connection");


const cadastrarProduto = async (req,res) => {
    const {nome, valor} = req.body;

    const novoProduto = await db.query("INSERT INTO produtos VALUES (DEFAULT, ?, ?)", [ nome, valor]); 

    const produtos = {
        id: novoProduto[0].insertId,
        nome: nome,
        valor: valor,
    } 
    res.json(produtos).status(201).end();
}


const listarProdutos = async (req,res) => {
    const lista = await db.query("SELECT * FROM produtos");
    res.json(lista[0]).end();
}

const atualizarProduto = async (req,res) => {
    const {id, nome, valor} = req.body;

    try{
        const atualiza = await db.query("UPDATE produtos SET nome = ?, valor = ? WHERE id = ?", [nome, valor,id]);

            const info = {msg:""};

            if(atualiza[0].affectedRows === 0) {
                info.msg = "Nenhum produto encontrado";
            }else if(atualiza[0].affectedRows === 1){
                info.msg = "Produto atualizado com sucesso";
            }

            res.status(200).json(info).end();
    }catch(error) {
        console.log(error);

        res.status(500).end();
    }
};

const excluirProduto = async (req,res) => {
    const idProduto = req.params.id;

    try {
        const delPro = await db.query("DELETE FROM produtos WHERE id = ?", 
            [idProduto]);

            const info = {msg:""};

        if(delPro[0].affectedRows === 1){
            info.msg = "Excluido com sucesso";
        }else if(delPro[0].affectedRows === 0){
            info.msg = "Pedido não encontrado";
        }

        res.status(200).json(info).end();
    } catch (error) {
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "";
        }

        res.status(500).json(info).end();
    }
};

module.exports = {
    cadastrarProduto,
    listarProdutos,
    excluirProduto,
    atualizarProduto
}