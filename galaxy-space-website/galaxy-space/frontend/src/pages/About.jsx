import React, { useState } from 'react'
import StarField from '../components/StarField/StarField.jsx'
import PlanetCard from '../components/PlanetCard/PlanetCard.jsx'
import styles from './About.module.css'

// 🌍 About Page - Solar System explorer with all planets
// Planet data with emojis, facts, and visual info
const PLANETS_DATA = [
  {
    id: 'sun',
    name: 'The Sun ☀️',
    emoji: '☀️',
    color: '#FFD700',
    size: '1.39 million km',
    distance: 'Center of Solar System',
    temp: '5,500°C surface',
    facts: [
      '1.3 million Earths could fit inside the Sun!',
      'The Sun is actually a giant ball of hot plasma.',
      'It takes 8 minutes for sunlight to reach Earth.',
      'The Sun makes up 99.8% of our solar system\'s mass!'
    ]
  },
  {
    id: 'mercury',
    name: 'Mercury',
    emoji: '🪨',
    color: '#b5b5b5',
    size: '4,879 km',
    distance: '77 million km',
    temp: '-180°C to 430°C',
    facts: [
      'Mercury is the smallest planet in our solar system!',
      'A year on Mercury is only 88 Earth days.',
      'Mercury has no atmosphere, so it has huge temperature swings.',
      'It has craters all over, just like our Moon!'
    ]
  },
  {
    id: 'venus',
    name: 'Venus',
    emoji: '🌋',
    color: '#e8c47b',
    size: '12,104 km',
    distance: '261 million km',
    temp: '465°C (hottest!)',
    facts: [
      'Venus is the hottest planet, even hotter than Mercury!',
      'A day on Venus is longer than its year!',
      'Venus spins backwards compared to most planets.',
      'It\'s covered in thick clouds of sulfuric acid!'
    ]
  },
  {
    id: 'earth',
    name: 'Earth 🌍',
    emoji: '🌍',
    color: '#4fc3f7',
    size: '12,742 km',
    distance: '150 million km',
    temp: '-88°C to 58°C',
    facts: [
      'Earth is the only planet known to have life!',
      '71% of Earth\'s surface is covered by water.',
      'Earth has a powerful magnetic field that protects us.',
      'Our Moon is the 5th largest moon in the solar system!'
    ]
  },
  {
    id: 'moon',
    name: 'The Moon 🌙',
    emoji: '🌙',
    color: '#c0c0c0',
    size: '3,474 km',
    distance: '384,400 km from Earth',
    temp: '-173°C to 127°C',
    facts: [
      'Humans first walked on the Moon in 1969!',
      'The Moon controls Earth\'s tides with its gravity.',
      'The same side of the Moon always faces Earth.',
      'The Moon is slowly moving away from Earth every year!'
    ]
  },
  {
    id: 'mars',
    name: 'Mars',
    emoji: '🔴',
    color: '#ff4500',
    size: '6,779 km',
    distance: '225 million km',
    temp: '-125°C to 20°C',
    facts: [
      'Mars is called the Red Planet because of its rusty soil!',
      'Mars has the tallest volcano in the solar system: Olympus Mons.',
      'A day on Mars is 24 hours and 37 minutes — similar to Earth!',
      'Mars has two tiny moons: Phobos and Deimos!'
    ]
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    emoji: '🟠',
    color: '#f4a460',
    size: '139,820 km',
    distance: '778 million km',
    temp: '-108°C cloud tops',
    facts: [
      'Jupiter is the biggest planet — 1,300 Earths could fit inside!',
      'The Great Red Spot is a storm that\'s been raging 400+ years!',
      'Jupiter has 95 known moons!',
      'Jupiter acts as a "shield," attracting dangerous asteroids away from Earth!'
    ]
  },
  {
    id: 'saturn',
    name: 'Saturn',
    emoji: '🪐',
    color: '#c8a96e',
    size: '116,460 km',
    distance: '1.4 billion km',
    temp: '-178°C',
    facts: [
      'Saturn\'s rings are made of ice and rock pieces!',
      'Saturn is so light it could float on water!',
      'Saturn has 146 moons — the most of any planet!',
      'The rings are 282,000 km wide but only 100m thick!'
    ]
  },
  {
    id: 'uranus',
    name: 'Uranus',
    emoji: '🔵',
    color: '#7de8e8',
    size: '50,724 km',
    distance: '2.9 billion km',
    temp: '-224°C (coldest!)',
    facts: [
      'Uranus spins on its side — it\'s tilted 98 degrees!',
      'Uranus is the coldest planet in the solar system!',
      'It has 13 known rings.',
      'A year on Uranus takes 84 Earth years!'
    ]
  },
  {
    id: 'neptune',
    name: 'Neptune',
    emoji: '💙',
    color: '#3f5efb',
    size: '49,244 km',
    distance: '4.5 billion km',
    temp: '-214°C',
    facts: [
      'Neptune has the fastest winds in the solar system — 2,100 km/h!',
      'Neptune was discovered by math before it was even seen!',
      'One year on Neptune = 165 Earth years.',
      'Neptune\'s largest moon Triton orbits backwards!'
    ]
  }
]

function About() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = PLANETS_DATA.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    if (filter === 'all') return matchSearch
    if (filter === 'inner') return ['mercury','venus','earth','moon','mars'].includes(p.id) && matchSearch
    if (filter === 'outer') return ['jupiter','saturn','uranus','neptune'].includes(p.id) && matchSearch
    if (filter === 'special') return ['sun','moon'].includes(p.id) && matchSearch
    return matchSearch
  })

  return (
    <div className={styles.aboutPage}>
      <StarField />

      {/* Nebula decorations */}
      <div className={styles.nebula1} />
      <div className={styles.nebula2} />

      {/* Page header */}
      <div className={styles.pageHeader}>
        <div className={styles.headerIcon}>🌌</div>
        <h1 className={styles.pageTitle}>Solar System Explorer</h1>
        <p className={styles.pageSubtitle}>
          Click any planet card to discover amazing fun facts! 🚀
        </p>
      </div>

      {/* Filter controls */}
      <div className={styles.controls}>
        <input
          type="text"
          placeholder="🔍 Search planets..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={styles.searchInput}
        />
        <div className={styles.filterButtons}>
          {['all','inner','outer','special'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`${styles.filterBtn} ${filter === f ? styles.activeFilter : ''}`}
            >
              {{ all: '🌌 All', inner: '🌍 Inner', outer: '🪐 Outer', special: '☀️ Special' }[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Planet count */}
      <p className={styles.countText}>
        Showing <strong>{filtered.length}</strong> space objects
      </p>

      {/* Planet grid */}
      <div className={styles.planetGrid}>
        {filtered.map((planet, i) => (
          <div
            key={planet.id}
            className={styles.cardAnimWrapper}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <PlanetCard planet={planet} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className={styles.noResults}>
            <span>🔭</span>
            <p>No planets found! Try a different search.</p>
          </div>
        )}
      </div>

      {/* Solar system orbital diagram */}
      <div className={styles.orbitSection}>
        <h2 className={styles.orbitTitle}>🌞 Solar System at a Glance</h2>
        <div className={styles.orbitDiagram}>
          <div className={styles.sunCenter}>☀️</div>
          {['🪨','🌋','🌍','🔴','🟠','🪐','🔵','💙'].map((p, i) => (
            <div
              key={i}
              className={styles.orbitRing}
              style={{
                width: `${120 + i * 55}px`,
                height: `${120 + i * 55}px`,
                animationDuration: `${4 + i * 2}s`
              }}
            >
              <div className={styles.orbitPlanet}>{p}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
