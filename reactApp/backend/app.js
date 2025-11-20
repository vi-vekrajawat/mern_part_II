import express from "express"
import mongoose, { Schema } from "mongoose"
import cors from "cors"

const app = express()

const USerModel = mongoose.Schema({
    name:{
        type:String,
    },
    password:{
        type:String
    },
    contact:{
        type:String
    },
    bio:{
        type:String
    }
})

export const Model = mongoose.model("Model",USerModel)

mongoose.connect("mongodb://127.0.0.1:27017/SignUp").then(()=>{
    app.use(cors())
    app.use(express.json())
    app.post("/api/signup",async(req,res)=>{
        try {
            const {name,password,contact,bio}  = req.body
            const newUSer = await Model.create({name,password,contact,bio})
            res.json(newUSer)
        } catch (error) {
            console.log(err)
            res.json(err)
        }
    })
    app.get('/api/get-user',async(req,res)=>{
        try {
            const getAll = await Model.find()
            res.json(getAll)
            
        } catch (error) {
            console.log(err)
            res.json(error)
        }
    })
    // app.use()
    app.listen(3000,()=>{
        console.log("Database connected")
    })
}).catch((err)=>{
    console.log(err)
    console.log("Something is error")
})