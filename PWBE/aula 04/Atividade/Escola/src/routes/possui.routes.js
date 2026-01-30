const express = require("express");
const router = express.Router();

const PossuiControllers = require("../controllers/possui.controller");

router.get("/possui", PossuiControllers.listar);
router.get("/possui/:id", PossuiControllers.buscar);
router.post("/possui", PossuiControllers.cadastrar);
router.delete("/possui/:id", PossuiControllers.apagar);
router.put("/possui", PossuiControllers.alterar);
router.patch("/possui/:id", PossuiControllers.atualizar);


module.exports = router;