import express from "express"
import Lead from "./lead.model.js"

const router = express.Router()

// ✅ GET ALL LEADS
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 })

    res.json({
      success: true,
      data: leads
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

// ✅ UPDATE LEAD STATUS
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    res.json({
      success: true,
      data: lead
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

export default router
