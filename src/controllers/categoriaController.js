import categoriaModel from "../models/categoriaModel.js";
    
const categoriaController = {

    criarCategoria: async (req, res) => {
        try {
            const { idCategoria, descricaoCategoria, dataCad } = req.body;

            //Buscar por id do produto
            const result = await categoriaModel.buscarUm(idCategoria);

            if (result.length > 0) {
                return res.status(409).json({ erro: `Categoria não encontrado!` });
            }

            await categoriaModel.criarCategoria(idCategoria, descricaoCategoria, dataCad);

            res.status(200).json({ message: `Categoria cadastrado com sucesso!` });

        } catch (error) {
            console.error(`Erro ao cadastrar categoria!`, error);
            res.status(500).json({ erro: `Erro no servidor ao cadastradar categoria!` });
        }
    },

    listarCategoria: async (req, res) => {
        try {

            const { idCategoria } = req.query;

            if (idCategoria) {
                if (idCategoria.length != 36) {
                    return res.status(400).json({ erro: "id do categoria inválido" });
                }

                const categoria = await categoriaModel.buscarUm(idCategoria);

                return res.status(200).json(categoria);
            }

            const categoria = await categoriaModel.buscarTodos();
            res.status(200).json(categoria);

        } catch (error) {
            console.error('Erro ao lista os categoria:', error);
            res.status(500).json({ message: 'Erro ao buscar categorias' });
        }
    }
}

export default categoriaController;