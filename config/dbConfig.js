const sequelize = require('sequelize')
 
const conexao = new sequelize('defaultdb', 'avnadmin', 'AVNS_XImasVSg5TYOYsVuxHk', {
    host: 'mysql-289ad88d-ricardo-9fb4.g.aivencloud.com',
    port:'17469',
    dialect: 'mysql',
    dialectOptions:{ //basicamente é o sertificado de segurança
        ssl:{
            require:true,
            rejectUnauthorized: false
        }
    },
    logging:false
})
 
async function testarConexao() {
    try{
 
        await conexao.authenticate()
        console.log("Banco conectado com sucesso")
 
    } catch(err){
        console.log("Não deu certo, moio")
    }
}
 
testarConexao()
 
module.exports = conexao