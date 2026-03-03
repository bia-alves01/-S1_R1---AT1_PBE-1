import pool from "../config/db.js";

const categoriaModel = {

    criarCategoria: async (idCategoria, descricaoCategoria, dataCad) => {
        const sql = `
            INSERT INTO categorias (idCategoria, descricaoCategoria, dataCad)
            VALUES (?, ?, ?)
        `;
        const [rows] = await pool.execute(sql, [idCategoria, descricaoCategoria, dataCad]);
        return rows;
    },

    buscarUm: async (idCategoria) => {
        const sql = "SELECT * FROM categorias WHERE idCategoria = ?";
        const [rows] = await pool.execute(sql, [idCategoria]);
        return rows;
    },

    buscarTodos: async () => {
        const [rows] = await pool.execute(
            "SELECT * FROM categorias"
        );
        return rows;
    }
};

export default categoriaModel;