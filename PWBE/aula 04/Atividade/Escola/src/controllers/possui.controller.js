const possui = require("../data/possui.data.js");

const listar = (req, res) => {
    res.status(200).send(possui).end();
};

const buscar = (req, res) => {
    const idPossui= req.params.id;

    var pos = "não encontrado";

    possui.forEach((possui, index) => {
        if(p.id === idPossui) {
            pos = possui;
        }
    });

    res.send(pos).end();
};
const cadastrar = (req,res) => {
    const novoPossui = req.body;
    p.push(novoPossui);
    res.status(201).send("Cadastrado com sucesso !").end();
};

const apagar = (req, res) => {
    const idPossui = req.params.id;

    var indice = -1;

    p.forEach((p, index) => {
        if(possui.id === idPossui) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        possui.splice(indice, 1);
        res.status(204).end();
    }
};

    const alterar = (req, res) => {
        const possuiAlterado = req.body;

        var encontrei = false;

        p.forEach ((possui, index) => {
            if (possui.id === possuiAlterado.id) {
                p[index] = possuiAlterado;
                encontrei = true;
            }
        });

        if(encontrei === false) {
            res.status(404).end();
        }else {
            res.status(201).end ();
        }
    };

    const atualizar = (req, res) => {
        const idPossui = req.params.id;
        const novosDados = req.body;
        
        var indice = -1;

        p.forEach ((possui, index) => {
            if(possui.id === idPossui) indice = index;
        
        });

        if(indice === -1) {
            res.status(404).end();
        }else {
             Object.keys(novosDados).forEach((key) => {
                p[indice] [key] = novosDados[key];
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