import Razorpay from "razorpay"
import Panel from "./panel.model.js"
import { generateInvoice } from "./invoice.service.js"

const RAZORPAY_KEY = "PASTE_KEY"
const RAZORPAY_SECRET = "PASTE_SECRET"

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY,
  key_secret: RAZORPAY_SECRET
})

export const createPaymentLink = async (req, res) => {
  const { phone, amount } = req.body

  const payment = await razorpay.paymentLink.create({
    amount: amount * 100,
    currency: "INR",
    description: "Aura Wellness Booking",
    customer: { name: "Customer", contact: phone }
  })

  return res.json({
    success: true,
    link: payment.short_url
  })
}

export const confirmPayment = async (req, res) => {
  try {
    const { phone, amount } = req.body

    let user = await Panel.findOne({ phone })

    if (!user) {
      user = await Panel.create({ phone })
    }

    user.paymentStatus = "paid"
    user.totalSpent += amount
    user.status = "closed"
    await user.save()

    // ✅ Invoice generate
    const invoicePath = generateInvoice(phone, amount)

    console.log("📄 Invoice:", invoicePath)

    return res.json({
      success: true,
      invoice: invoicePath
    })

  } catch (err) {
    console.log("❌ ERROR:", err.message)
    res.status(500).json({ error: err.message })
  }
}
