import PDFDocument from "pdfkit"
import fs from "fs"
import path from "path"

export const generateInvoice = (phone, amount) => {
  const filePath = path.join("uploads", `${phone}.pdf`)

  const doc = new PDFDocument()
  doc.pipe(fs.createWriteStream(filePath))

  doc.fontSize(20).text("Aura Wellness Invoice", { align: "center" })
  doc.moveDown()

  doc.fontSize(12).text(`Customer: ${phone}`)
  doc.text(`Amount Paid: ₹${amount}`)
  doc.text(`Date: ${new Date().toLocaleDateString()}`)

  doc.moveDown()
  doc.text("Thank you for your booking 💆‍♂️", { align: "center" })

  doc.end()

  return filePath
}
