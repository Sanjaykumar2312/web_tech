import React, { useState } from 'react'
import styles from './PlanetCard.module.css'

// 🪐 PlanetCard - Enhanced Interactive Card
function PlanetCard({ planet }) {
  const [flipped, setFlipped] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)

  const handleClick = () => {
    setFlipped(prev => !prev)
    setClicked(true)

    // 🔊 Optional sound effect
    const audio = new Audio('/sounds/click.mp3')
    audio.play().catch(() => {}) // prevent error if not loaded

    setTimeout(() => setClicked(false), 300)
  }

  return (
    <div
      className={`${styles.cardWrapper} 
                  ${clicked ? styles.clicked : ''} 
                  ${hovered ? styles.hovered : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>

        {/* 🌍 FRONT SIDE */}
        <div
          className={styles.cardFront}
          style={{ '--planet-color': planet.color }}
        >
          {/* Glow Ring */}
          <div
            className={styles.glowRing}
            style={{ borderColor: planet.color }}
          />

          {/* Planet Emoji */}
          <div className={styles.planetEmoji}>
            {planet.emoji}
          </div>

          {/* Name */}
          <h3 className={styles.planetName}>{planet.name}</h3>

          {/* Stats */}
          <div className={styles.stats}>
            <Stat icon="📏" label="Size" value={planet.size} />
            <Stat icon="🛸" label="Distance" value={planet.distance} />
            <Stat icon="🌡️" label="Temp" value={planet.temp} />
          </div>

          <p className={styles.flipHint}>👆 Tap for fun facts!</p>
        </div>

        {/* 🌟 BACK SIDE */}
        <div
          className={styles.cardBack}
          style={{ '--planet-color': planet.color }}
        >
          <h3 className={styles.funFactTitle}>
            🌟 {planet.name} Facts!
          </h3>

          <ul className={styles.factsList}>
            {planet.facts.map((fact, i) => (
              <li key={i} className={styles.factItem}>
                <span className={styles.factBullet}>⭐</span>
                {fact}
              </li>
            ))}
          </ul>

          <p className={styles.flipHint}>👆 Tap to go back</p>
        </div>

      </div>
    </div>
  )
}

// 📊 Nested Component
function Stat({ icon, label, value }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statIcon}>{icon}</span>
      <div>
        <span className={styles.statLabel}>{label}</span>
        <span className={styles.statValue}>{value}</span>
      </div>
    </div>
  )
}

export default PlanetCard