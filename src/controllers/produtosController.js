
const { produtoModel } = require("../models/produtosModel");
//const { default: produtoModel } = require("../models/produtoModel");

const produtoController = {
    criarProduto: async (req, res) => {
        try {
            const { idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad } = req.body;

            if (idProduto == undefined || idCategoria == undefined || nomeProduto == undefined || valorProduto == undefined || vinculoImagem == undefined || dataCad == undefined) {
                return res.status(400).json({ erro: `Campos obrigatórios não respondidos!` });
            }

            //Buscar por id do produto
            const result = await produtoModel.buscarPorId(idProduto);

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
    },
    // editarProduto: async (req, res) => {

    //     try {
    //         const { idProduto } = req.params;
    //         const { idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad } = req.body;

    //         const produtoAtualizado = await produtoModel.buscarUm(idProduto);

    //         if (!produtoAtualizado || produtoAtualizado.length === 0) {
    //             console.log("idProduto (params):", idProduto);
    //             console.log("tipo do id:", typeof idProduto);
    //             return res.status(404).json({ erro: "Produto não encontrado!" });
    //         }

    //         const produtoAtual = produtoResultado[0];

    //         // idProduto, idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad
    //         const idCategNovo = idCategoria?? produtoAtual.idCategoria;
    //         const nomeProdutoNovo = nomeProduto ?? produtoAtual.nomeProduto;
    //         const valorProdutoNovo = valorProduto ?? produtoAtual.valorProduto;
    //         const vinculoImagemNovo = vinculoImagem ?? produtoAtual.vinculoImagem;
    //         const dataCadNovo = dataCad ?? produtoAtual.dataCad;

    //         await produtoModel.atualizarproduto(idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad);

    //         res.status(200).json({ mensagem: "Produto atualizado com sucesso!" });

    //     } catch (error) {
    //         console.error("Erro ao atualizar produto:", error);
    //         res.status(500).json({ erro: "Erro interno no servidor ao atualizar produto!" });
    //     }
    // },
     deletarProduto: async (req, res) => {
        try {
            const { idproduto } = req.params;

            //Verificar se id é válido
            if (!idproduto || idproduto.length !== 36) {
                return res.status(400).json({ erro: "id do produto inválido!" });
            }

            const produto = await produtoModel.buscarUm(idproduto);

            if (!produto || produto.length <= 0) {
                return res.status(404).json({ erro: "produto não encontrado!" });
            }

            const pedidos = await pedidoModel.buscarPorIdproduto(idproduto);

            if (pedidos.length > 0) {
                return res.status(409).json({ erro: "produto com pedidos cadastrados, não é possível deletar!" });
            }

            await produtoModel.deletarproduto(idproduto);

            return res.status(200).json({ mensagem: "produto deletado com sucesso!" });

        } catch (error) {
            console.error("Erro ao deletar produto:", error);
            return res.status(500).json({ erro: "Erro ao deletar produto!", errorMessage: error.message });
        }
    }



}

module.exports = { produtoController };
