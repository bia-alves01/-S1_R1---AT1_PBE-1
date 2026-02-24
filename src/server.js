import express from 'express'
import 'dotenv/config'
//import categoriasRoutes from './routes/categorias.routes.js';
import produtosRoutes from './routes/produtosRoutes.js';
import bodyParser from 'body-parser';

const app = express();
const PORT = process.env.PORT || 8000

app.use(bodyParser.json());
//app.use('/', categoriasRoutes);
app.use('/', produtosRoutes);

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});