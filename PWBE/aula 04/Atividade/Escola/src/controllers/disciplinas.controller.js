const disciplinas = require("../data/disciplinas.data.js");

const listar = (req, res) => {
    res.status(200).send(disciplinas).end();
};

const buscar = (req, res) => {
    const idDisciplina = req.params.id;

    var disc = "não encontrado";

    disciplinas.forEach((disciplina, index) => {
        if(disciplina.id === idDisciplina) {
            disc = disciplina;
        }
    });

    res.send(disc).end();
};
const cadastrar = (req,res) => {
    const novaDisciplina = req.body;
    disciplinas.push(novaDisciplina);
    res.status(201).send("Cadastrada com sucesso !").end();
};

const apagar = (req, res) => {
    const idDisciplina = req.params.id;

    var indice = -1;

    disciplinas.forEach((disciplina, index) => {
        if(disciplina.id === idDisciplina) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        disciplinas.splice(indice, 1);
        res.status(204).end();
    }
};

    const alterar = (req, res) => {
        const disciplinaAlterado = req.body;

        var encontrei = false;

        disciplinas.forEach ((disciplina, index) => {
            if (disciplina.id === disciplinaAlterado.id) {
                disciplinas[index] = disciplinaAlterado;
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
        const idDisciplina = req.params.id;
        const novosDados = req.body;
        
        var indice = -1;

        disciplinas.forEach ((disciplina, index) => {
            if(disciplina.id === idProfessor) indice = index;
        
        });

        if(indice === -1) {
            res.status(404).end();
        }else {
             Object.keys(novosDados).forEach((key) => {
                disciplinas[indice] [key] = novosDados[key];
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