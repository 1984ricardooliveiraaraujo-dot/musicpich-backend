const MusicasModels = require("../models/musicaModel") // MusicasModels Recebendo a tabela musicas


class adminController {


    static async listarMusicas(req, res) {
        const musicas = await MusicasModels.findAll()
        res.json(musicas) // mostra para o usuario todas as musicas cadastradas
    }

    static async cadastrarMusicas(req, res) {
        try {
            const { nome, cantor, link, capa } = req.body
            const novaMusica = await MusicasModels.create({ nome, cantor, link, capa }) // Contante novaMusica recebe espere criar (nome, cantor, link) em MusicasModels
            res.json({ mesage: 'Musica cadastrada com Sucesso', dados: novaMusica }) // Exibe uma mesagem de informaçção que a musica foi cadastrada, e quero que exiba o que foi cadastrado

        } catch (err) {
            res.json({ message: 'Não foi possivel cadastrar o produto' }) // se der erro na criação de uma resposta


        }
    }

    static async alterarMusicas(req, res) {
        try {
            const id = req.params.id
            const novaMusica = req.body
            const musicaSelecionada = await MusicasModels.findByPk(id)
            const musicaAlterada = await musicaSelecionada.update(novaMusica)
            res.json({ message: "Musica Alterada com Sucesso", dados: musicaAlterada })

        } catch (err) {
            res.json({ message: "Não foi possivel Alterar" })

        }
    }

    static async deletarMusicas(req, res) {
        try {
            const id = req.params.id
            const musicaSelecionada = await MusicasModels.findByPk(id)
            await musicaSelecionada.destroy()
            res.json({ message: "Musica Deletada com Sucesso" })

        } catch (err) {
            res.json({ message: "Não foi possivel deletar a musica" })

        }

    }




}

module.exports = adminController
