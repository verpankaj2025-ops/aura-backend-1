import { errorHandler } from "../shared/middlewares/errorHandler.js"
import http from "http"
import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import routes from "../routes/index.js"
import { initSocket } from "./socket.js"
import { verifyWebhook, receiveMessage } from "../modules/integrations/whatsapp/webhook.handler.js"

dotenv.config()
const app = express()
const server = http.createServer(app)
// 🔥 SOCKET INIT
initSocket(server)
app.use(cors())
app.use(express.json())
// 🔥 DIRECT WHATSAPP WEBHOOK (NO INTERFERENCE)
app.get("/api/whatsapp/webhook", verifyWebhook)
app.post("/api/whatsapp/webhook", receiveMessage)
// normal routes
app.use("/api", routes)

app.get("/", (req, res) => {
  res.send("Aura Backend Running ✅");
});

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err))
const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log("Server running on port", PORT)
})
app.use(errorHandler)
