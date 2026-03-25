import Panel from "./panel.model.js"

// 🔥 CREATE PANEL (LEAD)
export const createPanel = async (req, res) => {
  try {
    const data = await Panel.create({
      ...req.body,
      userId: req.userId
    })

    res.json(data)
  } catch (err) {
    console.log("❌ CREATE ERROR:", err.message)
    res.status(500).json({ error: err.message })
  }
}

// 🔥 GET PANELS (USER BASED)
export const getPanels = async (req, res) => {
  try {
    const data = await Panel.find({ userId: req.userId })
    res.json(data)
  } catch (err) {
    console.log("❌ FETCH ERROR:", err.message)
    res.status(500).json({ error: err.message })
  }
}
