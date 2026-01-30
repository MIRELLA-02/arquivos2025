const turmas = require("../data/turmas.data");

const listar = (req, res) => {
    res.status(200).send(turmas).end();
};

const buscar = (req, res) => {
    const idTurma= req.params.id;

    var turm = "não encontrada";

    turmas.forEach((turma, index) => {
        if(turma.id === idTurma) {
            turm = turma;
        }
    });

    res.send(turm).end();
};
const cadastrar = (req,res) => {
    const novoTurma = req.body;
    turmas.push(novoTurma);
    res.status(201).send("Cadastrada com sucesso !").end();
};

const apagar = (req, res) => {
    const idTurma = req.params.id;

    var indice = -1;

    turmas.forEach((turmas, index) => {
        if(turmas.id === idTurma) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        turmas.splice(indice, 1);
        res.status(204).end();
    }
};

    const alterar = (req, res) => {
        const turmaAlterada = req.body;

        var encontrei = false;

        turmas.forEach ((turma, index) => {
            if (turma.id === turmaAlterada.id) {
                turmas[index] = turmaAlterada;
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
        const idTurma = req.params.id;
        const novosDados = req.body;
        
        var indice = -1;

        turmas.forEach ((turma, index) => {
            if(turma.id === idTurma) indice = index;
        
        });

        if(indice === -1) {
            res.status(404).end();
        }else {
             Object.keys(novosDados).forEach((key) => {
                turmas[indice] [key] = novosDados[key];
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