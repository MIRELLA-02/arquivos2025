const validaGerente = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "GERENTE") {
        next();
    }else{
        res.status(401).send("Sem livre de acesso");
    }
};

const validaSupervisor = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "SUPERVISOR") {
        next();
    }else{
        res.status(401).send("Sem livre de acesso");
    }
};


module.exports = {
    validaGerente,
    validaSupervisor
}