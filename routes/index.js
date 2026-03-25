import express from "express"

import chatRoutes from "../modules/chat/chat.routes.js"
import leadRoutes from "../modules/leads/lead.routes.js"
import ruleRoutes from "../modules/automation/rule.routes.js"

const router = express.Router()

router.use("/chats", chatRoutes)
router.use("/leads", leadRoutes)
router.use("/rules", ruleRoutes)

export default router
