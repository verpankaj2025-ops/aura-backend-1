import express from "express"
import { createPanel, getPanels } from "./panel.controller.js"
import { protect } from "../../shared/middleware/auth.js"

const router = express.Router()

// 🔥 APPLY PROTECT TO ALL ROUTES
router.use(protect)

router.post("/panel", createPanel)
router.get("/panels", getPanels)

export default router
