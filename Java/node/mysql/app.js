import express from "express"
import { Sequelize } from "sequelize"
// import db from "./db/dbConfig.js"
import "./db/dbConfig.js"

const app = express()


app.use("/",(request,response)=>{
    response.send("hello ji")
})
app.listen(3000,()=>{
    console.log("Server Started")
})