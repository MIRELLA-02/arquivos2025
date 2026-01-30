const express = require("express");
const router = express.Router();

const PedidoController = require("../controller/pedido.controller");

router.get("/pedidos",  PedidoController.listar);
router.get("/pedidos/:data",  PedidoController.buscar);
router.post("/pedido", PedidoController.cadastrar);
router.put("/pedido/:data",  PedidoController.alterar);
router.patch("/pedido/:data",  PedidoController.atualizar);


module.exports = router;