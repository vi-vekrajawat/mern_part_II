import User from "../model/User.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const createUser = async (req, res) => {
    try {
        let { name, email, password } = req.body
        const find = await User.findOne({ email })
        if (!find) {
            password = await bcrypt.hash(password, 12)
            const createNew = await User.create({ name, email, password })
            res.json(createNew)
        }
        else {
            res.json({ message: "USer Exist" })
        }
    } catch (error) {
        console.log(error)
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const find = await User.findOne({ email })
        if (find) {
            const pass = await bcrypt.compare(password, find.password)
            if (pass) {
                const finded = await User.findOne({ email })
                const token = jwt.sign({ id: finded._id, email: finded.email }, "sdfskhskfnskfhsdkfsf", { expiresIn: "1hr" })
                res.cookie("token", token)

                // return res.json(finded, token)
                return res.json({success:true,message:"User Found",finded,token})
            }
            else {
                res.json({ message: "Password not Match" })
            }
        }
        else {
            res.json({success:false, message: "User not Found" })
        }
    } catch (error) {
        console.log(error)
    }
}

export const auth = async (req, res) => {
    try {
        const token = req.cookie.token
        if (token) {
            const decode = jwt.verify("token", "sdfskhskfnskfhsdkfsf");
            req.User = decode;
            next();
        }

    } catch (error) {
        console.log(error)
    }
}