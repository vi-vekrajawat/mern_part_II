import e from "express";
import mongoose from "mongoose";
import cors from "cors"
import router from "./routes/User.routes.js";

const app = e()

mongoose.connect("mongodb+srv://infovivek123456:A5Yb2AIMTk5BqBrb@cluster0.2rjcwhy.mongodb.net/reduxLearning?retryWrites=true&w=majority&appName=Cluster0").then((res)=>{
    app.use(e.json())
    app.use(cors())
    app.use(e.urlencoded({extended:true}))
    app.use('/user',router)
    app.listen(3000,()=>{
        console.log("Server connected")
    })
}).catch((err)=>{
    console.log(err)
})