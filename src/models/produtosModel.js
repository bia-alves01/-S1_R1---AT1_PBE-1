import pool from  "../config/db.js";

const produtoModel = {

    cadastraProduto: async (nomeProduto) => {
        const sql = "INSERT INTO produtos (nomeProduto) VALUES (?)";
        const [rows] = await pool.execute(sql, [nomeProduto]);
        return rows;
    },

    buscarUm: async (idProduto) => {
        const sql = "SELECT * FROM produtos WHERE idProduto = ?";
        const [rows] = await pool.execute(sql, [idProduto])
        return rows
    },

    buscarTodos: async (idProduto) => {
        try {
            const [rows] = await pool.execute(
                "SELECT * FROM produtos"
            );
            return rows;
        } catch (error) {
            console.error("Erro ao buscar produtos:", error);
            throw error;
        }
    }
}


export default produtoModel;