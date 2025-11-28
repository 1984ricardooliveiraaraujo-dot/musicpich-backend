const { DataTypes} = require('sequelize')

const conexao = require('../config/dbConfig')

const Musicas = conexao.define ('musicas', { // Criamos uma tabela de Musicas, definimos no nosso banco de dados Sonar (Conexao), uma tabela chamda musicas, com as tabelas ID, NOME, CANTOR, LINK
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nome: {
        type: DataTypes.STRING
    },
    cantor:{
        type: DataTypes.STRING
    },
    link:{
        type: DataTypes.STRING
    },
    capa:{
        type: DataTypes.STRING
    }

})


Musicas.sync ()

module.exports = Musicas 
