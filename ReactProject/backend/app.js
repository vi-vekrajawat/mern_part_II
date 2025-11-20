import express from "express"
import mongoose from "mongoose"
import multer from "multer"
import cors from "cors"

const upload = multer({ dest: "file" })

const app = express()

mongoose.connect("mongodb://127.0.0.1:27017/mydatabase").then((reult) => {
    // console.log(reult)
    app.use(express.json())
    app.use(cors())
    app.use(express.urlencoded({ extended: true }))
    app.use('/file',express.static("file"))
    app.post("/api", upload.fields({name:"images",maxCount:5}), async (req, res) => {
        try {
            const { name } = req.body
            let filepath = req.file.path
            const createNew = await Module.create({ name, image:filepath })
            res.json(createNew)
        }
        catch (err) {
            console.log(err)
        }

    })
    app.get("/api/get",async(req,res)=>{
        try {
            const getall = await Module.find()
            res.json(getall)
        } catch (error) {
            console.log(error)
        }
    })
    app.listen(3000, () => {
        console.log("connected")
    })
}).catch((err) => {
    console.log(err)
})

const imageModule = mongoose.Schema({
    name: {
        type: String
    },
    image: {
        type: String
    }
})

const Module = mongoose.model("Module", imageModule)
export default Module





