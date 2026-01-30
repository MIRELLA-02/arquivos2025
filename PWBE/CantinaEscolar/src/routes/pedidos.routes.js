const express = require('express');
const router = express.Router();

const pedidosController = require("../controllers/pedidos.controller");

router.get("/pedidos", pedidosController.listarPedidos);
router.post("/pedido", pedidosController.cadastrarPedido);
router.delete("/pedido/:id",pedidosController.excluirPedido);
router.put("/pedido/:id", pedidosController.atualizarPedido);
router.get("/pedidos/totalpe", pedidosController.totalPedidos);
router.get("/pedidos/faturamento", pedidosController.faturamento);

module.exports = router;