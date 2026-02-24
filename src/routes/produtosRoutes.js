const express = require('express');
const router = express.Router();
const {produtoController} = require("../controllers/produtosController");
//export { produtosRoutes };

router.get('/', (req, res) => {
  res.send('Rota de produtos funcionando');
});

//router.get("/produto", produtoController.listarProduto);
router.post("/produto", produtoController.criarProduto);
//router.put("/produto/:idProduto", produtoController.atualizarProduto);
//router.delete("/produto/:idProduto", produtoController.deletarProduto);


module.exports = {produtosRoutes: router};