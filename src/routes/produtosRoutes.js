import produtoController from "../controllers/produtosController.js";
import categoriaController from "../controllers/categoriaController.js";
//import uploadImage from "../middlewares/uploadImage.middleware.js";
import { Router } from "express";

const routes = Router();

//routes.post('/produtos/imagens', uploadImage, produtoController.uploadArquivo);

routes.post('/produto', produtoController.criarProduto);
routes.get('/produto', produtoController.listarProduto);

routes.post('/categoria', categoriaController.criarCategoria);
routes.get('/categoria', categoriaController.listarCategoria);

export default routes;