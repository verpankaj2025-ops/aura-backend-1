import User from "./user.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const SECRET = "crmsecret"

// 🔥 REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // check existing user
    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(400).json({ error: "User already exists" })
    }

    const hashed = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashed
    })

    res.json({
      message: "User created",
      user
    })

  } catch (err) {
    console.log("❌ REGISTER ERROR:", err.message)
    res.status(500).json({ error: err.message })
  }
}

// 🔥 LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ error: "Wrong password" })
    }

    const token = jwt.sign({ id: user._id }, SECRET)

    res.json({ token })

  } catch (err) {
    console.log("❌ LOGIN ERROR:", err.message)
    res.status(500).json({ error: err.message })
  }
}
