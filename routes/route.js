const express = require('express')
const adminController = require('../controllers/adminController') // Importando as funções para dentro da variavel adminController
const router = express.Router() // Importando as funcionalidades de rotas da biblioteca Express 


router.get("/", adminController.listarMusicas) // Acessar as funções nas rotas.
router.post("/cadastrar", adminController.cadastrarMusicas) // quando o usuario acessar o end point, execulte a função cadastrar musica.
router.put("/alterar/:id", adminController.alterarMusicas) // quando o usuario acessar o end point, execulte a função alterar musica.
router.delete("/excluir/:id", adminController.deletarMusicas) // quando o usuario acessar o end point, execulte a função excluir musica.

module.exports = router