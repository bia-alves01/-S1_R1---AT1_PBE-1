const { sql, getConnection } = require(`../config/db`);

const ProdutoModel = {

    cadastraProduto: async (nomeProduto) => {
        const sql = "INSERT INTO produtos (nomeProduto) VALUES (?)";
        const [rows] = await pool.execute(sql, [nomeProduto]);
        return rows;
    },

    buscarUm: async () => {
        const sql = "SELECT * FROM produtos WHERE idProduto = @idProduto";
        const [rows] = await pool.execute(sql)
        return rows
    },

    buscarTodos: async () => {
        try {
            const pool = await getConnection();

            let querySQL = 'SELECT * FROM produtos';

            const result = await pool.request()
                .query(querySQL);

            return result.recordset;

        } catch (error) {
            console.log('Erro ao buscar Produtos: ', error);
            throw error;
        }
    },

    // editarProduto: async (idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad) => {
    //     try {
    //         const pool = await getConnection();

    //         const querySQL = `
    //             UPDATE produtos
    //             SET nomeProduto = @nomeProduto,
    //                 idCategoria = @idcategoria,
    //                 valorProduto = @valorProduto,
    //                 vinculoProduto = @vinculoProduto,
    //                 dataCad = @dataCad
    //             WHERE idProduto = @idProduto
    //         `;

    //         await pool.request()
    //             .input("idProduto", sql.UniqueIdentifier, idProduto)
    //             .input("nomeProduto", sql.VarChar(100), nomeProduto)
    //             .input("idCategoria", sql.Char(11), idCategoria)
    //             .input("valorProduto", sql.VarChar(12), valorProduto)
    //             .input("vinculoImagem", sql.VarChar(100), vinculoImagem)
    //             .input("dataCad", sql.VarChar(250), dataCad)
    //             .query(querySQL);

    //     } catch (error) {
    //         console.error("Erro ao atualizar Produto:", error);
    //         throw error;
    //     }
    // },

    deletarProduto: async (idProduto) => {
        try {
            const pool = await getConnection();

            const querySQL = `
                DELETE FROM produtos
                WHERE idProduto = @idProduto
            `;

            await pool.request()
                .input("idProduto", sql.UniqueIdentifier, idProduto)
                .query(querySQL);


        } catch (error) {
            console.error("Erro ao deletar Produto:", error);
            throw error;
        }
    }
}


module.exports = { ProdutoModel }