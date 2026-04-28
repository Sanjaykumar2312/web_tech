import React from 'react'
import styles from './LoadingSpinner.module.css'

// ⏳ LoadingSpinner - Animated loading indicator
function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className={styles.spinnerWrapper}>
      <div className={styles.orbit}>
        <div className={styles.planet}>🪐</div>
        <div className={styles.satellite}>🛸</div>
      </div>
      <p className={styles.loadingText}>{text}</p>
    </div>
  )
}

export default LoadingSpinner
