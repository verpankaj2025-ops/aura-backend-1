import mongoose from "mongoose"

const automationSchema = new mongoose.Schema({
  name: String,

  trigger: {
    type: String,
    enum: ["NEW_LEAD", "MESSAGE_RECEIVED", "TAG_ADDED"],
  },

  conditions: [
    {
      type: {
        type: String,
        enum: ["KEYWORD", "VISIT_COUNT", "TAG", "SOURCE"],
      },
      value: String,
      operator: String,
    },
  ],

  actions: [
    {
      type: {
        type: String,
        enum: ["SEND_MESSAGE", "ADD_TAG", "BOOKING", "ASSIGN_AGENT"],
      },
      value: String,
    },
  ],

  isActive: {
    type: Boolean,
    default: true,
  },
})

export default mongoose.model("Automation", automationSchema)
