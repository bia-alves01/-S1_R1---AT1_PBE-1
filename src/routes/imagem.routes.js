import imagemController from "../controllers/imagem.constroller.js";
import uploadImage from "../middlewares/uploadImage.milddlewares.js"
import uploadFile from "../middlewares/uploadDocuments.middlewares.js";
import { Router } from "express";

const imagensRoutes = Router();

imagensRoutes.post('/produtos/imagens', uploadImage, imagemController.upload);
imagensRoutes.post('/produtos/docs', uploadFile, imagemController.upload);

export default imagensRoutes;

