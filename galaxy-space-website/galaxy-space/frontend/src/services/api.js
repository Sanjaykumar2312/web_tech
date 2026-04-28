import axios from 'axios'

// 📡 API Service - All backend calls using Axios
// Base URL points to our Express backend
const API = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// ---- CONTACT API ----
// POST /api/contact - Submit contact form
export const submitContact = async (formData) => {
  const response = await API.post('/contact', formData)
  return response.data
}

// GET /api/contact - Get all contacts (admin)
export const getContacts = async () => {
  const response = await API.get('/contact')
  return response.data
}

// ---- CHATBOT API ----
// POST /api/chat - Send message to chatbot
export const sendChatMessage = async (message) => {
  const response = await API.post('/chat', { message })
  return response.data
}

export default API
