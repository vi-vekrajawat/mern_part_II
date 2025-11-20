import expres from "express"
import { auth, createUser, login } from "../controller/User.controller.js"
const router = expres.Router()

router.post("/sing-up",createUser)
router.post("/login",login)
export default router