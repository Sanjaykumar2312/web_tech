// 📡 Contact Routes - Enhanced Version
const express = require('express')
const router = express.Router()
const Contact = require('../models/Contact')

// Optional: install -> npm install validator
const validator = require('validator')

/**
 * 🛡️ Helper: Validate input
 */
const validateContact = ({ name, email, message }) => {
  if (!name || !email || !message) {
    return 'All fields are required: name, email, message'
  }

  if (!validator.isEmail(email)) {
    return 'Invalid email format'
  }

  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters'
  }

  if (message.trim().length < 5) {
    return 'Message must be at least 5 characters'
  }

  return null
}

/**
 * 🚀 POST /api/contact
 * Submit a new contact message
 */
router.post('/', async (req, res) => {
  try {
    let { name, email, message } = req.body

    // ✨ Sanitize input
    name = name?.trim()
    email = email?.trim().toLowerCase()
    message = message?.trim()

    // 🛡️ Validate
    const errorMsg = validateContact({ name, email, message })
    if (errorMsg) {
      return res.status(400).json({
        success: false,
        error: errorMsg
      })
    }

    // 🌍 Capture user metadata (optional)
    const userIP = req.ip
    const userAgent = req.headers['user-agent']

    // 🪐 Save to DB
    const contact = await Contact.create({
      name,
      email,
      message,
      ip: userIP,
      userAgent
    })

    console.log(`📨 New contact from: ${name} <${email}>`)

    // 🎉 Kid-friendly response
    res.status(201).json({
      success: true,
      message: '🚀 Message received! Our space crew will reply soon!',
      data: {
        id: contact._id,
        name: contact.name,
        createdAt: contact.createdAt
      }
    })
  } catch (error) {
    console.error('❌ Contact save error:', error)

    // 🧠 Mongoose validation
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message)
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      })
    }

    res.status(500).json({
      success: false,
      error: '🌌 Server error — please try again later!'
    })
  }
})

/**
 * 📊 GET /api/contact
 * Fetch latest contacts (Admin/Test)
 */
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select('-__v') // remove unnecessary field

    res.json({
      success: true,
      count: contacts.length,
      data: contacts
    })
  } catch (error) {
    console.error('❌ Fetch error:', error)

    res.status(500).json({
      success: false,
      error: 'Unable to fetch contacts'
    })
  }
})

module.exports = router