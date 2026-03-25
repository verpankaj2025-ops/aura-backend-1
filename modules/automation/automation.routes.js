import express from "express"
import {
  createAutomation,
  getAutomations,
  toggleAutomation
} from "./automation.controller.js"

const router = express.Router()

router.post("/", createAutomation)
router.get("/", getAutomations)

// 🔥 TOGGLE ROUTE
router.patch("/:id/toggle", toggleAutomation)

export default router
