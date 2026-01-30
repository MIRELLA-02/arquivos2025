const db = require("../data/connection");

const listarLocacoes = async (req,res) => {
    const lista = await db.query("SELECT * FROM locacoes");
    res.json(lista[0]).end();
}

const buscarLocacoes = async (req, res) => {
    const idLocacao= req.params.id;
    const locacao = await db.query("SELECT * FROM locacoes WHERE id = " + idLocacao);
    res.json(locacao[0]).end();
}

const cadastrarLocacao = async (req,res) => {
    const {id, cliente_id,filme_id, data_locacao, status, preco} = req.body;

    const novaLocacao = await db.query("INSERT INTO  locacoes VALUES (DEFAULT, ?, ?, ?, ?, ?)",[id, cliente_id, filme_id, data_locacao, status, preco]);

    const locacao = {
        id: id,
        cliente_id: cliente_id,
        filme_id: filme_id,
        data_locacao: data_locacao,
        status: status,
        preco: preco
    }
    res.json(locacao).status(201).end();
};
const excluirLocacao = async (req,res) => {
    const idLocacao = req.params.id;

    try {
        const delLoc = await db.query("DELETE FROM locacoes WHERE id = ?", 
            [idLocacao]);

            const info = {msg:""};

        if(delLoc[0].affectedRows === 1){
            info.msg = "Excluida com sucesso";
        }else if(delLoc[0].affectedRows === 0){
            info.msg = "Locacao não encontrada";
        }

        res.status(200).json(info).end();
    } catch (error) {
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "Locada";
        }

        res.status(500).json(info).end();
    }
};

const atualizarLocacao = async (req,res) => {
    const {id, cliente_id,filme_id, data_locacao, status, preco}= req.body;

    try{
        const atualiza = await db.query("UPDATE locacoes SET cliente_id = ?, filme_id = ?, data_locacao = ?, status = ?, preco = ? WHERE id = ?", 
            [cliente_id , filme_id,data_locacao, status, preco,  id]);

            const info = {msg:""};

            if(atualiza[0].affectedRows === 0) {
                info.msg = "Nenhuma locacao encontrada";
            }else if(atualiza[0].affectedRows === 1){
                info.msg = "Locacao atualizada com sucesso";
            }

            res.status(200).json(info).end();
    }catch(error) {
        console.log(error);

        res.status(500).end();
    }
};
const listarLocacoesPORID= async (req, res) => {
    const cliente_id = req.params.id;

    try{
        const buscarLocacoes = await db.query("SELECT * FROM locacoes WHERE cliente_id = ?", [cliente_id]);

        res.status(200).json(buscarLocacoes[0]).end();
    }catch(error){
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "Locação pendente";
        }

        res.status(500).json(info).end();
    }
};
 
const listarLocacoesPORSTATUS = async (req, res) => {
    const statuslocacao = req.params.status;

     try {
        const listStatus = await db.query("SELECT * FROM locacoes WHERE status = ?", [statuslocacao]);

            
        res.status(200).json(listStatus[0]).end();
    } catch (error) {
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "Locado";
        }

        res.status(500).json(info).end
}
};

const calcularFaturamento = async (req, res) => {
    const preco = req.params.preco;

     try {
        const calFat = await db.query("SELECT SUM(preco) FROM locacoes");

        res.status(200).json(calFat[0]).end();
    
    } catch (error) {
        const info = {msg:""};

        if(error.errno === 1451) {
            info.msg = "Locado";
        }

        res.status(500).json(info).end
}
};

const calcularStatus = async (req, res) => {
    try {
        const calSta = await db.query(
            "SELECT status, SUM(preco) AS 'total' FROM filmes INNER JOIN locacoes GROUP BY status"
        );

        res.status(200).json(calSta[0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Erro ao calcular total por status" }).end();
    }
};

const calcularMes = async (req, res) => {
     try {
        const calMes = await db.query(
            "SELECT data_locacao, SUM(preco) AS 'total' FROM locacoes INNER JOIN filmes GROUP BY data_locacao;"
        );

        res.status(200).json(calMes[0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Erro ao calcular total por mes" }).end();
    }
};

module.exports = {
    listarLocacoes,
    buscarLocacoes,
    cadastrarLocacao,
    excluirLocacao,
    atualizarLocacao,
    listarLocacoesPORID,
    listarLocacoesPORSTATUS,
    calcularFaturamento,
    calcularStatus,
    calcularMes
}



/* Como apagar uma coluna:
ALTER TABLE locacoes DROP COLUMN preco; */

/* SELECT * FROM locacoes INNER JOIN filmes ON locacoes.filme_id = filmes.id;*/

/* SELECT locacoes.*, filmes.preco FROM locacoes 
INNER JOIN filmes 
ON locacoes.filme_id = filmes.id;*/

/* SELECT locacoes.*, filmes.preco FROM locacoes 
INNER JOIN filmes 
ON locacoes.filme_id = filmes.id
ORDER BY locacoes.data_locacao DESC;*/

/* SELECT * FROM clientes 
INNER JOIN locacoes
ON locacoes.cliente_id = clientes.id;*/

/* SELECT * FROM clientes c
INNER JOIN locacoes l
ON l.cliente_id = c.id;*/

/*
SELECT c.*, COUNT(l.cliente_id) FROM 
clientes c
INNER JOIN locacoes l
ON l.cliente_id = c.id;
*/

/*
SELECT c.*, COUNT(l.cliente_id) FROM 
clientes c
INNER JOIN locacoes l
ON l.cliente_id = c.id
GROUP BY c.nome;*/

/* SELECT * FROM filmes
GROUP BY categoria; */

/*
SELECT categoria, AVG(preco) AS "Preco Medio" FROM filmes
GROUP BY categoria;*/

/*SELECT categoria,
AVG(preco) AS "Preco Medio",
COUNT(locacoes.filme_id) AS "n.locacoes"
FROM filmes
INNER JOIN locacoes 
ON filmes.id = locacoes.filme_id
GROUP BY categoria;*/
