// 🗄️ Database Connection - MongoDB via Mongoose
const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/galaxy-explorer'

    const conn = await mongoose.connect(mongoURI, {
      // These options ensure stable connection
      serverSelectionTimeoutMS: 5000,
    })

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`)
    console.log(`📦 Database: ${conn.connection.name}`)
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`)
    console.log('⚠️  Make sure MongoDB is running: mongod --dbpath /data/db')
    // Don't crash — allow app to run without DB (chatbot still works client-side)
    console.log('🟡 Running without database — contact form will not save data.')
  }
}

module.exports = connectDB
