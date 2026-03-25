import express from "express"
import { verifyWebhook, receiveMessage } from "./whatsapp.controller.js"

const router = express.Router()

// ✅ NO /api HERE
router.get("/whatsapp/webhook", verifyWebhook)
router.post("/whatsapp/webhook", receiveMessage)

export default router
