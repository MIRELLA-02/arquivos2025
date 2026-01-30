const express = require('express');
const router = express.Router();

const encomendasController = require("../controllers/encomendas.controller");


router.get("/encomendas", encomendasController.listarEncomendas);
router.get("/encomenda/:id",encomendasController.buscarEncomendas);
router.post("/encomenda", encomendasController.cadastrarEncomenda);
router.delete("/encomenda/:id",encomendasController.excluirEncomenda);
router.put("/encomenda/:id", encomendasController.atualizarEncomenda);
router.get("/encomenda/:id", encomendasController.listarEncomClientes);
router.get("/encomendas/pendentes", encomendasController.listarEncomendasPendentes);
router.get("/encomendas/total", encomendasController.totalEncomenda);

module.exports = router;