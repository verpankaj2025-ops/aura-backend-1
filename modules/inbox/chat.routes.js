import express from "express"
import { getChats, getMessages } from "./chat.controller.js"

const router = express.Router()

router.get("/chats", getChats)
router.get("/messages/:chatId", getMessages)

export default router
