const express = require('express');
const router = express.Router();

const produtosController = require("../controllers/produtos.controller");

router.get("/produtos", produtosController.listarProdutos);
router.post("/produto", produtosController.cadastrarProduto);
router.delete("/produto/:id",produtosController.excluirProduto);
router.put("/produto/:id", produtosController.atualizarProduto);

module.exports = router;