import mysql from "mysql2"
import { Sequelize } from "sequelize"

const connnection = new Sequelize("sqlze","root","root",{
    host:"localhost",
    dialect:"mysql"
})

connnection.authenticate().then((result)=>{
    console.log("Coonected sequlize")
}).catch((err)=>{
    console.log(err)
})
    
    export default connnection