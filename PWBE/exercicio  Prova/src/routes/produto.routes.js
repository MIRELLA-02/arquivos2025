const express = require("express");
const router = express.Router();

const ProdutoController = require("../controller/produto.controller");

router.get("/produto",  ProdutoController.listar);
router.get("/produto/:id", ProdutoController.buscar);
router.post("/produto", ProdutoController.cadastrar);
router.delete("/produto/:id", ProdutoController.apagar);
router.put("/produto",ProdutoController.alterar);
router.patch("/produto/:id", ProdutoController.atualizar);



module.exports = router;