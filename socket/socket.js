import { Server } from "socket.io"

let io = null

export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "*" }
  })

  io.on("connection", (socket) => {
    console.log("⚡ User connected:", socket.id)

    socket.on("send_message", (data) => {
      console.log("📩 Message:", data)

      io.emit("receive_message", data)
    })

    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id)
    })
  })
}

export const getIO = () => io
