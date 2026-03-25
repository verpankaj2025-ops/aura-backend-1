import { getIO } from "../../sockets/socket.server.js"

export const emitEvent = (event, data) => {
  const io = getIO()
  io.emit(event, data)
}
