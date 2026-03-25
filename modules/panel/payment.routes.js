import express from "express"
import { createPaymentLink, confirmPayment } from "./payment.controller.js"

const router = express.Router()

router.post("/pay", createPaymentLink)
router.post("/payment-success", confirmPayment)

export default router
