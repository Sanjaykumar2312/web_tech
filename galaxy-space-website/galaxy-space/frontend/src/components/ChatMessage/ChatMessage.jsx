import React from 'react'
import styles from './ChatMessage.module.css'

// 💬 ChatMessage - Individual chat bubble component
// Shows human messages on right, alien messages on left
function ChatMessage({ message }) {
  const isUser = message.sender === 'user'

  return (
    <div className={`${styles.messageRow} ${isUser ? styles.userRow : styles.botRow}`}>
      {/* Avatar */}
      {!isUser && (
        <div className={styles.avatar}>
          <span className={styles.avatarEmoji}>👽</span>
        </div>
      )}

      {/* Message bubble */}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.botBubble}`}>
        {/* Sender label */}
        <span className={styles.senderLabel}>
          {isUser ? '🧑‍🚀 You' : '👽 Zorbax the Alien'}
        </span>
        <p className={styles.messageText}>{message.text}</p>
        <span className={styles.timestamp}>{message.time}</span>
      </div>

      {/* User avatar */}
      {isUser && (
        <div className={styles.avatar}>
          <span className={styles.avatarEmoji}>🧑‍🚀</span>
        </div>
      )}
    </div>
  )
}

export default ChatMessage
