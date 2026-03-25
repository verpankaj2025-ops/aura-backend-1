import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  plan: {
    type: String,
    default: "trial" // trial | active | expired
  },

  trialExpires: {
    type: Date,
    default: () => new Date(Date.now() + 7*24*60*60*1000)
  }

}, { timestamps: true })

export default mongoose.model("User", userSchema)
