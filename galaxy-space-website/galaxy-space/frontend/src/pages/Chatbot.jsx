import React, { useState, useRef, useEffect } from 'react'
import StarField from '../components/StarField/StarField.jsx'
import ChatMessage from '../components/ChatMessage/ChatMessage.jsx'
import { sendChatMessage } from '../services/api.js'
import styles from './Chatbot.module.css'

// Quick question suggestions for kids
const QUICK_QUESTIONS = [
  '🪐 Tell me about Saturn',
  '☀️ How hot is the Sun?',
  '🌍 Why is Earth special?',
  '🌙 How far is the Moon?',
  '👽 Do aliens exist?',
  '🚀 How fast do rockets go?',
  '⭐ How many stars exist?',
  '🌌 What is a black hole?'
]

// 🤖 Chatbot Page - Chat with Zorbax the Alien
function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: '👋 Greetings, Earthling! I am Zorbax, your friendly alien guide from the Andromeda Galaxy! 🌌 Ask me ANYTHING about space, planets, stars, or the universe! What would you like to explore today? 🚀',
      time: formatTime(new Date())
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async (text) => {
    const msgText = text || input.trim()
    if (!msgText) return

    setInput('')

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: msgText,
      time: formatTime(new Date())
    }
    setMessages(prev => [...prev, userMsg])
    setIsTyping(true)

    try {
      // Call backend chatbot API via Axios
      const data = await sendChatMessage(msgText)
      setIsTyping(false)

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: data.reply,
        time: formatTime(new Date())
      }
      setMessages(prev => [...prev, botMsg])
    } catch (err) {
      setIsTyping(false)
      // Fallback if backend is offline
      const fallback = getFallbackResponse(msgText)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: fallback,
        time: formatTime(new Date())
      }])
    }

    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleClear = () => {
    setMessages([{
      id: Date.now(),
      sender: 'bot',
      text: '🔄 Chat cleared! Ready for new space adventures! Ask me anything! 🚀',
      time: formatTime(new Date())
    }])
  }

  return (
    <div className={styles.chatbotPage}>
      <StarField />

      {/* Animated alien decorations */}
      <div className={styles.alienLeft}>👽</div>
      <div className={styles.alienRight}>🛸</div>
      <div className={styles.spacemanTop}>🧑‍🚀</div>
      <div className={styles.spacemanBottom}>👩‍🚀</div>

      {/* Nebula backgrounds */}
      <div className={styles.nebula1} />
      <div className={styles.nebula2} />

      <div className={styles.pageLayout}>
        {/* Page header */}
        <div className={styles.chatHeader}>
          <div className={styles.alienAvatar}>👽</div>
          <div className={styles.chatHeaderText}>
            <h1 className={styles.chatTitle}>Zorbax the Alien</h1>
            <div className={styles.onlineStatus}>
              <span className={styles.onlineDot} />
              Online from Andromeda Galaxy
            </div>
          </div>
          <button onClick={handleClear} className={styles.clearBtn} title="Clear chat">
            🗑️
          </button>
        </div>

        {/* Chat container - glassmorphism */}
        <div className={styles.chatContainer}>
          {/* Messages area */}
          <div className={styles.messagesArea}>
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className={styles.typingIndicator}>
                <span className={styles.typingAvatar}>👽</span>
                <div className={styles.typingBubble}>
                  <span /><span /><span />
                </div>
                <span className={styles.typingLabel}>Zorbax is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick questions */}
          <div className={styles.quickQuestions}>
            <p className={styles.quickLabel}>💡 Quick questions:</p>
            <div className={styles.quickBtns}>
              {QUICK_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(q.slice(2))} // Remove emoji prefix
                  className={styles.quickBtn}
                  disabled={isTyping}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input area */}
          <div className={styles.inputArea}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Zorbax about space... 🌌"
              className={styles.chatInput}
              disabled={isTyping}
              maxLength={300}
            />
            <button
              onClick={() => sendMessage()}
              className={styles.sendBtn}
              disabled={isTyping || !input.trim()}
              title="Send message"
            >
              🚀
            </button>
          </div>
        </div>

        {/* Message count */}
        <p className={styles.msgCount}>
          {messages.length} message{messages.length !== 1 ? 's' : ''} in this session
        </p>
      </div>
    </div>
  )
}

// ---- Helpers ----

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Fallback responses when backend is offline (client-side knowledge base)
function getFallbackResponse(msg) {
  const m = msg.toLowerCase()
  if (m.includes('saturn')) return "🪐 Saturn is the RINGED wonder of our solar system! Its beautiful rings are made of billions of ice and rock pieces. Saturn is so light it could float on water! It has 146 moons!"
  if (m.includes('sun') || m.includes('star')) return "☀️ The Sun is our nearest star — a gigantic ball of hot plasma! It's 1.39 million km wide. The light you see left the Sun 8 minutes ago! It has enough hydrogen fuel to burn for another 5 billion years!"
  if (m.includes('earth')) return "🌍 Earth is the ONLY known planet with life! It's the third planet from the Sun. 71% of its surface is water! Our atmosphere protects us like a giant invisible shield!"
  if (m.includes('moon')) return "🌙 Earth's Moon is about 384,400 km away! Humans first walked on it in 1969. The Moon controls our tides. The same side always faces Earth because it rotates at the same speed it orbits!"
  if (m.includes('mars')) return "🔴 Mars, the Red Planet, gets its color from rusty iron in its soil! It has the tallest volcano in the solar system: Olympus Mons (21km high!). NASA robots are exploring it right now!"
  if (m.includes('jupiter')) return "🟠 Jupiter is the GIANT of our solar system — 1,300 Earths could fit inside! Its Great Red Spot is a storm bigger than Earth that's been raging for 400+ years! It has 95 moons!"
  if (m.includes('black hole')) return "🕳️ A black hole is a region of space where gravity is SO strong that not even light can escape! They form when massive stars collapse. The nearest black hole is about 1,000 light-years from Earth!"
  if (m.includes('alien')) return "👽 As an alien myself, I can tell you — the universe is HUGE! With 200 billion trillion stars, scientists think life probably exists elsewhere. We just haven't confirmed it yet. Keep looking up! 🔭"
  if (m.includes('rocket') || m.includes('fast')) return "🚀 Rockets travel at about 28,000 km/h to reach orbit! The fastest spacecraft ever, Parker Solar Probe, travels at 692,000 km/h. It would take you to the Moon in 33 minutes!"
  if (m.includes('uranus')) return "🔵 Uranus is the TILTED planet — it spins on its side at 98 degrees! It's the coldest planet at -224°C and takes 84 Earth years to complete one orbit around the Sun!"
  if (m.includes('neptune')) return "💙 Neptune is the windiest planet with gusts of 2,100 km/h — that's 9x stronger than Earth's worst hurricane! It's 4.5 billion km away and takes 165 Earth years for one orbit!"
  if (m.includes('mercury')) return "🪨 Mercury is the smallest planet and closest to the Sun! But it's NOT the hottest (that's Venus). A day on Mercury lasts 59 Earth days, and its surface looks just like our Moon!"
  if (m.includes('venus')) return "🌋 Venus is the HOTTEST planet at 465°C — hot enough to melt lead! It spins so slowly that a day on Venus is longer than its year. Its thick atmosphere traps heat like a giant oven!"
  if (m.includes('galaxy')) return "🌌 A galaxy is a MASSIVE collection of stars, gas, and dust held together by gravity! Our home, the Milky Way, has 200-400 billion stars! There are an estimated 2 trillion galaxies in the observable universe!"
  if (m.includes('hello') || m.includes('hi') || m.includes('hey')) return "🖐️ Greetings, young explorer! Zorbax here, beaming in from Andromeda! Ready for a space adventure? Ask me about any planet, star, or space mystery! 🚀"
  return `🌌 Great question, Earthling! Space has endless mysteries! Did you know there are more stars in the universe than grains of sand on ALL of Earth's beaches combined? ⭐ Ask me about a specific planet, black holes, rockets, or aliens for a detailed cosmic answer! 🚀`
}

export default Chatbot
