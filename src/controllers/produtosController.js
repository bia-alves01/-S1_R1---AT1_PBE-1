 
const { produtoModel } = require("../models/produtosModel");
//const { default: produtoModel } = require("../models/produtoModel");

const produtoController = {
 criarProduto: async (req, res) => {
        try {
            const { idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad } = req.body;

            if ( idProduto == undefined || idCategoria == undefined || nomeProduto == undefined ||  valorProduto == undefined || vinculoImagem == undefined || dataCad == undefined ) {
                return res.status(400).json({ erro: `Campos obrigatórios não respondidos!` });
            }

            //Buscar por id do produto
            const result = await produtoModel.buscarPorId(idProduto);

            if (result.length > 0) {
                return res.status(409).json({ erro: `Produto não encontrado!` });
            }

            //Se após o usuário clocar todas as informações corretas, irá criar um novo cliente
            await clienteModel.cadastrarProduto(idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad);

            res.status(200).json({ message: `Produto cadastrado com sucesso!` });

        } catch (error) {
            console.error(`Erro ao cadastrar produto!`, error);
            res.status(500).json({ erro: `Erro no servidor ao cadastradar produto!` });
        }
    }

}

module.exports = { produtoController };
