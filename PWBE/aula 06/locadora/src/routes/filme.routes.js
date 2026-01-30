const express = require('express');
const router = express.Router();

const filmesController = require("../controllers/filmes.controller");

router.get("/filmes", filmesController.listarFilmes);
router.get("/filmes/:id",filmesController.buscarFilmes);
router.post("/filme", filmesController.cadastrarFilme);
router.delete("/filme/:id",filmesController.excluirFilme);
router.put("/filme",filmesController.atualizarFilme);
router.get("/faturamento",filmesController.calcularFaturamentoFilmes);

module.exports = router;
