const db = require("../data/connection");

const listarProdutos = async (req,res) => {
    const lista = await db.query("SELECT * FROM produtos");
    res.json(lista[0]).end();
}

const buscarProdutos = async (req, res) => {
    const idPro = req.params.id;
    const produtos = await db.query("SELECT * FROM produtos WHERE id = " + idPro);
    res.json(produtos[0]).end();
}

const cadastrarProduto = async (req,res) => {
    const {preco, nome, categoria, descricao} = req.body;

    const novoProduto = await db.query("INSERT INTO produtos VALUES (DEFAULT, ?, ?, ?, ?)", [preco, nome, categoria, descricao]); 

    
    const produtos = {
        id: novoProduto[0].insertId,
        preco: preco,
        nome: nome,
        categoria: categoria,
        descricao: descricao,
    } 
    res.json(produtos).status(201).end();
}


const excluirProduto = async (req,res) => {
    const idPro = req.params.id;

    try {
        const delPro = await db.query("DELETE FROM produtos WHERE id = ?", 
            [idPro]);

            const info = {msg:""};

        if(delPro[0].affectedRows === 1){
            info.msg = "Excluido com sucesso";
        }else if(delPro[0].affectedRows === 0){
            info.msg = "Produto não encontrado";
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

const atualizarProduto = async (req,res) => {
    const {id, nome, categoria, descricao, preco} = req.body;

    try{
        const atualiza = await db.query("UPDATE produtos SET nome = ?, categoria = ?, descricao = ?, preco = ? WHERE id = ?", [nome, categoria, descricao, preco, id]);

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

const produtoMaisEncomendado = async (req, res) => {
    const lista = await db.query("SELECT produto_id, SUM(quantidade) AS total_encomendado FROM encomendas GROUP BY produto_id ORDER BY total_encomendado DESC LIMIT 1" );

    res.json(lista[0]).end();
};

module.exports = {
    listarProdutos,
    buscarProdutos,
    cadastrarProduto,
    excluirProduto,
    atualizarProduto,
    produtoMaisEncomendado
}