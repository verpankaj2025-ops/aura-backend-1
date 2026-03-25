import express from "express"
import { assignLead, markPayment, getTeamData } from "./team.controller.js"

const router = express.Router()

router.post("/assign", assignLead)
router.post("/payment", markPayment)
router.get("/team-dashboard", getTeamData)

export default router
