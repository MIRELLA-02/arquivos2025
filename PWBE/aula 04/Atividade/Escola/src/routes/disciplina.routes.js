const express = require("express");
const router = express.Router();

const DisciplinaControllers = require("../controllers/disciplinas.controller");

router.get("/disciplinas", DisciplinaControllers.listar);
router.get("/disciplinas/:id", DisciplinaControllers.buscar);
router.post("/disciplina", DisciplinaControllers.cadastrar);
router.delete("/disciplina/:id", DisciplinaControllers.apagar);
router.put("/disciplina", DisciplinaControllers.alterar);
router.patch("/disciplina/:id", DisciplinaControllers.atualizar);


module.exports = router;