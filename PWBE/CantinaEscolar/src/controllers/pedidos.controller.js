const db = require("../data/connection");


const cadastrarPedido = async (req,res) => {
    const {data, quantidade, id_aluno, id_produto} = req.body;

    const novoPedido = await db.query("INSERT INTO pedidos VALUES (DEFAULT, ?, ?, ?, ?)", [ data, quantidade, id_aluno, id_produto ]); 

    
    const pedidos = {
        id: novoPedido[0].insertId,
        data: data,
        quantidade: quantidade,
        id_aluno: id_aluno,
        id_produto: id_produto,
    } 
    res.json(pedidos).status(201).end();
}
const listarPedidos = async (req,res) => {
    const lista = await db.query("SELECT * FROM pedidos");
    res.json(lista[0]).end();
}

const atualizarPedido = async (req,res) => {
    const {id, data, quantidade, id_aluno, id_produto} = req.body;

    try{
        const atualiza = await db.query("UPDATE pedidos SET data = ?, quantidade = ?, id_aluno = ?, id_produto = ? WHERE id = ?", [data,quantidade,id_aluno,id_produto,id]);

            const info = {msg:""};

            if(atualiza[0].affectedRows === 0) {
                info.msg = "Nenhum pedido encontrado";
            }else if(atualiza[0].affectedRows === 1){
                info.msg = "Pedido atualizado com sucesso";
            }

            res.status(200).json(info).end();
    }catch(error) {
        console.log(error);

        res.status(500).end();
    }
};

const excluirPedido = async (req,res) => {
    const idPedido = req.params.id;

    try {
        const delPed = await db.query("DELETE FROM pedidos WHERE id = ?", 
            [idPedido]);

            const info = {msg:""};

        if(delPed[0].affectedRows === 1){
            info.msg = "Excluido com sucesso";
        }else if(delPed[0].affectedRows === 0){
            info.msg = "Pedido não encontrado";
        }

        res.status(200).json(info).end();
    } catch (error) {
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "Pedido pendente";
        }

        res.status(500).json(info).end();
    }
};

const totalPedidos = async (req, res) => {
    const produto = req.params.nome;
    const totalpe = await db.query("SELECT p.nome, SUM(pe.quantidade) AS pedidos_total FROM produtos p INNER JOIN pedidos pe ON p.id = pe.id_produto GROUP BY p.nome;", [produto]);
    res.json(totalpe[0]).end();
}

const faturamento = async (req, res) => {
    const produto = req.params.valor;
    const fattotal = await db.query("SELECT SUM(p.valor * pe.quantidade) AS faturamento FROM produtos p INNER JOIN pedidos pe ON p.id = pe.id_produto;", [produto]);
    res.json(fattotal[0]).end();
}


module.exports = {
    cadastrarPedido,
    listarPedidos,
    excluirPedido,
    atualizarPedido,
    totalPedidos,
    faturamento
}