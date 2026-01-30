const express = require("express");
const router = express.Router();

const ProfessorControllers = require("../controllers/professores.controller");

router.get("/professores", ProfessorControllers.listar);
router.get("/professores/:id", ProfessorControllers.buscar);
router.post("/professor", ProfessorControllers.cadastrar);
router.delete("/professor/:id", ProfessorControllers.apagar);
router.put("/professor", ProfessorControllers.alterar);
router.patch("/professor/:id", ProfessorControllers.atualizar);


module.exports = router;