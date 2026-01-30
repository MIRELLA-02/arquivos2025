const db = require("../data/connection");

const listarEncomendas = async (req,res) => {
    const lista = await db.query("SELECT * FROM encomendas");
    res.json(lista[0]).end();
}

const buscarEncomendas = async (req, res) => {
    const idEnco = req.params.id;
    const encomendas = await db.query("SELECT * FROM encomendas WHERE id = " + idEnco);
    res.json(encomendas[0]).end();
}

const cadastrarEncomenda = async (req,res) => {
    const {cliente_id, produto_id, data_retirada, status, quantidade, valor } = req.body;

    const novaEnco = await db.query("INSERT INTO encomendas VALUES (DEFAULT, ?,?,?,?,?,?)", [cliente_id, produto_id, data_retirada, status, quantidade, valor]); 
    
    const encomendas = {
       id: novaEnco[0].insertId,
        cliente_id: cliente_id,
        produto_id: produto_id,
        data_retirada: data_retirada,
        status: status,
        quantidade: quantidade,
        valor: valor,
    }
    res.json(encomendas).status(201).end();
}


const excluirEncomenda = async (req,res) => {
    const idEnco = req.params.id;

    try {
        const delEnco = await db.query("DELETE FROM encomendas WHERE id = ?", 
            [idEnco]);

            const info = {msg:""};

        if(delEnco[0].affectedRows === 1){
            info.msg = "Excluida com sucesso";
        }else if(delEnco[0].affectedRows === 0){
            info.msg = "Encomenda não encontrada";
        }

        res.status(200).json(info).end();
    } catch (error) {
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "Encomenda pendente";
        }

        res.status(500).json(info).end();
    }
};

const atualizarEncomenda = async (req,res) => {
    const {id, cliente_id, produto_id, data_retirada, status, quantidade, valor } = req.body;

    try{
        const atualiza = await db.query("UPDATE encomendas SET cliente_id = ?, produto_id = ?, data_retirada = ?, status = ?, quantidade =?, valor =?   WHERE id = ?", [cliente_id, produto_id, data_retirada, status, quantidade, valor, id]);

            const info = {msg:""};

            if(atualiza[0].affectedRows === 0) {
                info.msg = "Nenhuma encomenda encontrada";
            }else if(atualiza[0].affectedRows === 1){
                info.msg = "Encomenda atualizada";
            }

            res.status(200).json(info).end();
    }catch(error) {
        console.log(error);

        res.status(500).end();
    }
};

const listarEncomClientes = async (req, res) => {
    const idCliente = req.params.id;

    const lista = await db.query("SELECT * FROM encomendas WHERE cliente_id = ?",[idCliente]);

    res.json(lista[0]).end();
};


const listarEncomendasPendentes = async (req, res) => {
    const lista = await db.query("SELECT *FROM encomendas WHERE status = 'Pendente'");

    res.json(lista[0]).end();
};

const totalEncomenda = async (req, res) => {
    const lista = await db.query("SELECT id, produto_id, quantidade, valor, (quantidade * valor) AS total_encomenda FROM encomendas;");

    res.json(lista[0]).end();
};

module.exports = {
    listarEncomendas,
    buscarEncomendas,
    cadastrarEncomenda,
    excluirEncomenda,
    atualizarEncomenda,
    listarEncomClientes,
    listarEncomendasPendentes,
    totalEncomenda
}