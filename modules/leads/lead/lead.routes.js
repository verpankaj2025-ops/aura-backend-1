import express from "express"

const router = express.Router()

// GET all leads
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Leads route working ✅",
    data: []
  })
})

export default router
