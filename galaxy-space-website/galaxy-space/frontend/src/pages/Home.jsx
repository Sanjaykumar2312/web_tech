import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StarField from '../components/StarField/StarField.jsx'
import styles from './Home.module.css'

// 🏠 Home Page - Galaxy Explorer landing page
function Home() {
  const [loaded, setLoaded] = useState(false)
  const [shootingStars, setShootingStars] = useState([])

  useEffect(() => {
    // Trigger entrance animations
    setTimeout(() => setLoaded(true), 100)

    // Generate random shooting stars
    const stars = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      top: Math.random() * 70 + '%',
      delay: Math.random() * 8 + 's',
      duration: Math.random() * 2 + 1.5 + 's',
      width: Math.random() * 100 + 80 + 'px'
    }))
    setShootingStars(stars)
  }, [])

  return (
    <div className={styles.homePage}>
      {/* Animated star canvas background */}
      <StarField />

      {/* Shooting stars */}
      {shootingStars.map(s => (
        <div
          key={s.id}
          className={styles.shootingStar}
          style={{
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
            width: s.width
          }}
        />
      ))}

      {/* Nebula blobs */}
      <div className={styles.nebula1} />
      <div className={styles.nebula2} />
      <div className={styles.nebula3} />

      {/* Floating planets decoration */}
      <FloatingPlanet emoji="🪐" className={styles.fp1} />
      <FloatingPlanet emoji="🌙" className={styles.fp2} />
      <FloatingPlanet emoji="⭐" className={styles.fp3} />
      <FloatingPlanet emoji="🌍" className={styles.fp4} />
      <FloatingPlanet emoji="☄️" className={styles.fp5} />

      {/* Main hero content */}
      <div className={`${styles.hero} ${loaded ? styles.heroLoaded : ''}`}>
        {/* Rocket icon */}
        <div className={styles.rocketHero}>🚀</div>

        <h1 className={styles.mainTitle}>
          Welcome to<br />
          <span className={styles.galaxyText}>Galaxy Explorer</span>
        </h1>

        <p className={styles.subtitle}>
          🌌 Blast off into an amazing adventure through the cosmos!
          <br />
          Discover planets, stars, and the mysteries of outer space!
        </p>

        {/* CTA Buttons */}
        <div className={styles.ctaButtons}>
          <Link to="/about" className={styles.btnPrimary}>
            <span>🪐 Explore Planets</span>
          </Link>
          <Link to="/chatbot" className={styles.btnSecondary}>
            <span>👽 Chat with Alien</span>
          </Link>
        </div>

        {/* Stats bar */}
        <div className={styles.statsBar}>
          <StatBadge icon="🪐" value="8" label="Planets" />
          <StatBadge icon="⭐" value="200B+" label="Stars" />
          <StatBadge icon="🌌" value="∞" label="Galaxies" />
          <StatBadge icon="🚀" value="1" label="You!" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <span>🛸</span>
        <p>Scroll to explore</p>
        <div className={styles.scrollArrow}>↓</div>
      </div>

      {/* Feature cards section */}
      <section className={styles.featuresSection}>
        <h2 className={styles.sectionTitle}>🌟 What to Explore</h2>
        <div className={styles.featureGrid}>
          <FeatureCard
            icon="🪐"
            title="Solar System"
            desc="Meet all 8 planets plus the Sun and Moon! Learn their sizes, distances, and cool facts."
            link="/about"
            color="#f4a460"
          />
          <FeatureCard
            icon="👽"
            title="Alien Chatbot"
            desc="Chat with Zorbax, our friendly alien! Ask any space question and get an out-of-this-world answer."
            link="/chatbot"
            color="#39ff14"
          />
          <FeatureCard
            icon="📡"
            title="Mission Control"
            desc="Send a message to our space station! Our crew of explorers will get back to you."
            link="/contact"
            color="#00f5ff"
          />
        </div>
      </section>

      {/* Fun facts ticker */}
      <div className={styles.factTicker}>
        <span className={styles.tickerLabel}>🌟 Space Fact:</span>
        <FactTicker />
      </div>
    </div>
  )
}

// --- Sub-components ---

function FloatingPlanet({ emoji, className }) {
  return <div className={`${styles.floatingPlanet} ${className}`}>{emoji}</div>
}

function StatBadge({ icon, value, label }) {
  return (
    <div className={styles.statBadge}>
      <span className={styles.statIcon}>{icon}</span>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

function FeatureCard({ icon, title, desc, link, color }) {
  return (
    <Link to={link} className={styles.featureCard} style={{ '--card-color': color }}>
      <div className={styles.featureIcon}>{icon}</div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDesc}>{desc}</p>
      <span className={styles.featureArrow}>→ Explore</span>
    </Link>
  )
}

const SPACE_FACTS = [
  "The Sun is so big that 1.3 million Earths could fit inside it! 🌞",
  "Saturn's rings are made of ice and rock! 🪐",
  "A day on Venus is longer than a year on Venus! 🌋",
  "Jupiter has 95 known moons! 🌙",
  "The Great Red Spot on Jupiter is a storm that's been going for 400 years! 🌀",
  "Light from the Sun takes 8 minutes to reach Earth! ☀️",
  "There are more stars in space than grains of sand on Earth! ⭐",
  "Neptune has winds 9x faster than the strongest hurricane on Earth! 🌊"
]

function FactTicker() {
  const [index, setIndex] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setIndex(i => (i + 1) % SPACE_FACTS.length)
        setFade(true)
      }, 500)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <span className={`${styles.factText} ${fade ? styles.fadeIn : styles.fadeOut}`}>
      {SPACE_FACTS[index]}
    </span>
  )
}

export default Home
