import Automation from "./automation.model.js"

// ✅ CREATE
export const createAutomation = async (req, res) => {
  try {
    const data = await Automation.create(req.body)
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// ✅ GET ALL
export const getAutomations = async (req, res) => {
  try {
    const data = await Automation.find()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// ✅ TOGGLE ON/OFF
export const toggleAutomation = async (req, res) => {
  try {
    const { id } = req.params

    const automation = await Automation.findById(id)

    if (!automation) {
      return res.status(404).json({ error: "Not found" })
    }

    automation.isActive = !automation.isActive

    await automation.save()

    res.json(automation)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
