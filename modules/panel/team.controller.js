import Panel from "./panel.model.js"

// 🔥 ASSIGN LEAD
export const assignLead = async (req, res) => {
  const { phone, agent } = req.body

  const user = await Panel.findOneAndUpdate(
    { phone },
    { assignedTo: agent, status: "contacted" },
    { new: true }
  )

  res.json(user)
}

// 🔥 MARK PAYMENT
export const markPayment = async (req, res) => {
  const { phone, amount } = req.body

  const user = await Panel.findOne({ phone })

  user.paymentStatus = "paid"
  user.totalSpent += amount
  user.status = "closed"

  await user.save()

  res.json(user)
}

// 🔥 TEAM DASHBOARD
export const getTeamData = async (req, res) => {
  const data = await Panel.find()

  const summary = {
    totalLeads: data.length,
    revenue: data.reduce((a, b) => a + (b.totalSpent || 0), 0),
    closed: data.filter(x => x.status === "closed").length
  }

  res.json({ data, summary })
}
