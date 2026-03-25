import express from "express"
import Rule from "./rule.model.js"

const router = express.Router()

router.get("/", async (req, res) => {
  const rules = await Rule.find().sort({ createdAt: -1 })
  res.json(rules)
})

router.post("/", async (req, res) => {
  const { keyword, reply } = req.body
  const rule = await Rule.create({ keyword, reply })
  res.json(rule)
})

router.put("/:id", async (req, res) => {
  const rule = await Rule.findById(req.params.id)
  rule.isActive = !rule.isActive
  await rule.save()
  res.json(rule)
})

router.delete("/:id", async (req, res) => {
  await Rule.findByIdAndDelete(req.params.id)
  res.json({ success: true })
})

export default router
