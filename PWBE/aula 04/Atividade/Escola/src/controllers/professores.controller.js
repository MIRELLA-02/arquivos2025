const professores = require("../data/professores.data.js");

const listar = (req, res) => {
    res.status(200).send(professores).end();
};

const buscar = (req, res) => {
    const idProfessor= req.params.id;

    var prof = "não encontrado";

    professores.forEach((professor, index) => {
        if(professor.id === idProfessor) {
            prof = professor;
        }
    });

    res.send(prof).end();
};
const cadastrar = (req,res) => {
    const novoProfessor = req.body;
    professores.push(novoProfessor);
    res.status(201).send("Cadastrado com sucesso !").end();
};

const apagar = (req, res) => {
    const idProfessor = req.params.id;

    var indice = -1;

    professores.forEach((professores, index) => {
        if(professores.id === idProfessor) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        professores.splice(indice, 1);
        res.status(204).end();
    }
};

    const alterar = (req, res) => {
        const professorAlterado = req.body;

        var encontrei = false;

        professores.forEach ((professor, index) => {
            if (professor.id === professorAlterado.id) {
                professores[index] = professorAlterado;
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
        const idProfessor = req.params.id;
        const novosDados = req.body;
        
        var indice = -1;

        professores.forEach ((professor, index) => {
            if(professor.id === idProfessor) indice = index;
        
        });

        if(indice === -1) {
            res.status(404).end();
        }else {
             Object.keys(novosDados).forEach((key) => {
                professores[indice] [key] = novosDados[key];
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