import jwt from "jsonwebtoken"

const SECRET = "crmsecret"

export const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]

  if (!token) return res.status(401).json({ error: "No token" })

  try {
    const decoded = jwt.verify(token, SECRET)
    req.userId = decoded.id
    next()
  } catch {
    res.status(401).json({ error: "Invalid token" })
  }
}
