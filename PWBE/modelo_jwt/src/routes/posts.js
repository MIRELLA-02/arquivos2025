const express = require('express');

const postsController = require("../controllers/posts");
const validate = require("../middlewares/auth");

const { validaGerente, validaSupervisor } = require("../middlewares/validaCargo");

const postsRoutes = express.Router();

postsRoutes.get('/posts', postsController.listarposts);
postsRoutes.post('/cadastrar/post', validate, validaGerente, postsController.cadastrarpost);
postsRoutes.delete('/delete/:id', validate, validaSupervisor, postsController.excluirpost);
postsRoutes.put('/atualizar/:id', validate, validaSupervisor, postsController.atualizarPost);


module.exports = postsRoutes;