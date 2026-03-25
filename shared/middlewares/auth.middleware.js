import jwt from "jsonwebtoken"

const authMiddleware = (req, res, next) => {
  try {
    console.log("📥 Headers:", req.headers)

    const authHeader = req.headers.authorization

    if (!authHeader) {
      return res.status(401).json({ error: "No token" })
    }

    const token = authHeader.split(" ")[1]

    console.log("🔑 Received Token:", token)

    const decoded = jwt.verify(token, "secret123")

    req.user = decoded
    next()
  } catch (err) {
    console.log("❌ Token Error:", err.message)
    return res.status(401).json({ error: "Invalid token" })
  }
}

export default authMiddleware
