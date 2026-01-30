const express = require("express");
const router = express.Router();

const ClienteController = require("../controller/cliente.controller");

router.get("/cliente/:cpf", ClienteController.buscar);
router.post("/cliente", ClienteController.cadastrar);
router.get("/cliente",ClienteController.listar);



module.exports = router;