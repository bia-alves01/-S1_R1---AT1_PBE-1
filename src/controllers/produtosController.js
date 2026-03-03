import produto from "../models/produtosModel.js"
//const { default: produtoModel } = require("../models/produtoModel");

const produtoController = {

    criarProduto: async (req, res) => {
        try {
            const { idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad } = req.body;

            if (idProduto == undefined || idCategoria == undefined || nomeProduto == undefined || valorProduto == undefined || vinculoImagem == undefined || dataCad == undefined) {
                return res.status(400).json({ erro: `Campos obrigatórios não respondidos!` });
            }

            //Buscar por id do produto
            const result = await produtoModel.buscarUm(idProduto);

            if (result.length > 0) {
                return res.status(409).json({ erro: `Produto não encontrado!` });
            }

            await produtoModel.cadastrarProduto(idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad);

            res.status(200).json({ message: `Produto cadastrado com sucesso!` });

        } catch (error) {
            console.error(`Erro ao cadastrar produto!`, error);
            res.status(500).json({ erro: `Erro no servidor ao cadastradar produto!` });
        }
    },

    listarProduto: async (req, res) => {
        try {

            const { idProduto } = req.query;

            if (idProduto) {
                if (idProduto.length != 36) {
                    return res.status(400).json({ erro: "id do produto inválido" });
                }

                const produto = await produtoModel.buscarUm(idProduto);

                return res.status(200).json(produto);
            }

            const produtos = await produtoModel.buscarTodos();
            res.status(200).json(produtos);

        } catch (error) {
            console.error('Erro ao lista os produtos:', error);
            res.status(500).json({ message: 'Erro ao buscar produtos' });
        }
    }

}

export default produtoController;
