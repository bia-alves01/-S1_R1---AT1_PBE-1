import pool from "../config/db.js";

const produtosModel = {
    insert:async (pProduto) => {
        const sql = 'INSERT INTO produtos (idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad) VALUES (?,?,?,?,?,?,?);';
        const values = [pProduto.idProduto, pProduto.idCategotia, pProduto.nomeProduto, pProduto.valorProduto, pProduto.vinculoImagem, pProduto.dataCad];
        const [rows] = await pool.execute(sql, values);
        return rows;
    }, 
    selectAll: async () => {
        const sql = "SELECT * FROM produtos;";
        const [rows] = await pool.execute(sql);
         return rows;
    }
}

export default produtosModel;