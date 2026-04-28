// 🚀 Galaxy Explorer - Express Backend Server
// Main entry point for the Node.js backend

const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/database')
const contactRoutes = require('./routes/contact')
const chatRoutes = require('./routes/chat')

// Initialize Express app
const app = express()
const PORT = process.env.PORT || 5000

// ---- Connect to MongoDB ----
connectDB()

// ---- Middleware ----

// Allow requests from our React frontend
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173'
  ],
  credentials: true
}))

// Parse JSON request bodies
app.use(express.json({ limit: '10kb' }))

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }))

// Request logger (development only)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`📡 ${req.method} ${req.path} - ${new Date().toLocaleTimeString()}`)
    next()
  })
}

// ---- Routes ----
app.use('/api/contact', contactRoutes)
app.use('/api/chat', chatRoutes)

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: '🚀 Galaxy Explorer Backend is ONLINE!',
    timestamp: new Date().toISOString(),
    mongodb: require('mongoose').connection.readyState === 1 ? '✅ Connected' : '❌ Disconnected'
  })
})

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: '🌌 Welcome to Galaxy Explorer API!',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      contact: 'POST /api/contact',
      chat: 'POST /api/chat'
    }
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `🔭 Route not found: ${req.originalUrl}`
  })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('🔴 Server Error:', err.stack)
  res.status(500).json({
    success: false,
    error: 'Something went wrong in the galaxy! 🌌'
  })
})

// ---- Start Server ----
app.listen(PORT, () => {
  console.log('')
  console.log('🌌 ================================')
  console.log('🚀  GALAXY EXPLORER BACKEND')
  console.log('🌌 ================================')
  console.log(`✅  Server running on port ${PORT}`)
  console.log(`🔗  URL: http://localhost:${PORT}`)
  console.log(`📡  API: http://localhost:${PORT}/api`)
  console.log(`💚  Health: http://localhost:${PORT}/api/health`)
  console.log('🌌 ================================')
  console.log('')
})

module.exports = app
