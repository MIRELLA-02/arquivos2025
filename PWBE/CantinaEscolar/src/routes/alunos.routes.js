const express = require('express');
const router = express.Router();


const alunosController = require("../controllers/alunos.controller");

router.get("/alunos", alunosController.listarAlunos);
router.post("/aluno", alunosController.cadastrarAluno);
router.delete("/aluno/:id",alunosController.excluirAluno);
router.put("/aluno/:id", alunosController.atualizarAluno);
router.get("/alunos/total", alunosController.totalAluno);

module.exports = router;