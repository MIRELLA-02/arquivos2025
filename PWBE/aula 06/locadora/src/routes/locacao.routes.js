const express = require('express');
const router = express.Router();

const locacoesController = require("../controllers/locacoes.controller");

router.get("/locacoes", locacoesController.listarLocacoes);
router.get("/locacoes/:id", locacoesController.buscarLocacoes);
router.post("/locacoes", locacoesController.cadastrarLocacao);
router.delete("/locacoes/:id", locacoesController.excluirLocacao);
router.put("/locacoes", locacoesController.atualizarLocacao);
router.get("/locacoes/cliente/:id", locacoesController.listarLocacoesPORID);
router.get("/locacoes/status/:status", locacoesController.listarLocacoesPORSTATUS);
router.get("/faturamento",locacoesController.calcularFaturamento);
router.get("/total/status",locacoesController.calcularStatus);
router.get("/total",locacoesController.calcularMes);

module.exports = router;
