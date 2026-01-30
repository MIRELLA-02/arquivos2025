const express = require("express");
const router = express.Router();

const TurmasControllers = require("../controllers/turmas.controller");

router.get("/turmas", TurmasControllers.listar);
router.get("/turmas/:id", TurmasControllers.buscar);
router.post("/turma", TurmasControllers.cadastrar);
router.delete("/turma/:id",TurmasControllers.apagar);
router.put("/turma", TurmasControllers.alterar);
router.patch("/turma/:id", TurmasControllers.atualizar);


module.exports = router;