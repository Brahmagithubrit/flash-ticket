import { Router } from "express"
import { handleSignup ,handleLogin } from "../controllers/auth.controller"

const router = Router()

router.post("/signup", handleSignup)
router.post("/login" , handleLogin)

export default router; 
