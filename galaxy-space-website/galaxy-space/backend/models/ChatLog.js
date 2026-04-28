// 💬 ChatLog Model - Optionally stores chat interactions
const mongoose = require('mongoose')

const chatLogSchema = new mongoose.Schema(
  {
    userMessage: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },
    botReply: {
      type: String,
      required: true
    },
    sessionId: {
      type: String,
      default: () => Math.random().toString(36).substring(2)
    }
  },
  {
    timestamps: true
  }
)

const ChatLog = mongoose.model('ChatLog', chatLogSchema)

module.exports = ChatLog
