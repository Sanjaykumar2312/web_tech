import React, { useState } from 'react'
import StarField from '../components/StarField/StarField.jsx'
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner.jsx'
import { submitContact } from '../services/api.js'
import styles from './Contact.module.css'

// 📡 Contact Page - Send a message to Mission Control
function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errors, setErrors] = useState({})

  // Validate form before submitting
  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Please enter your name, Explorer!'
    if (!formData.email.trim()) newErrors.email = 'We need your email to reply!'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'That email looks wrong!'
    if (!formData.message.trim()) newErrors.message = 'Don\'t forget to write a message!'
    else if (formData.message.length < 10) newErrors.message = 'Message too short! Tell us more!'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user types
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    try {
      // Send data to backend via Axios
      await submitContact(formData)
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
    }
  }

  return (
    <div className={styles.contactPage}>
      <StarField />

      <div className={styles.nebula1} />
      <div className={styles.nebula2} />

      {/* Floating decorations */}
      <div className={styles.floatDeco1}>📡</div>
      <div className={styles.floatDeco2}>🛸</div>
      <div className={styles.floatDeco3}>⭐</div>
      <div className={styles.floatDeco4}>🌙</div>

      <div className={styles.pageContent}>
        {/* Header */}
        <div className={styles.pageHeader}>
          <div className={styles.headerIcon}>📡</div>
          <h1 className={styles.pageTitle}>Mission Control</h1>
          <p className={styles.pageSubtitle}>
            Send a transmission to our space crew! We'll reply from orbit 🚀
          </p>
        </div>

        {/* Form card */}
        <div className={styles.formCard}>
          {status === 'success' ? (
            // Success message
            <SuccessMessage onReset={() => setStatus('idle')} />
          ) : (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <h2 className={styles.formTitle}>📨 Send a Message</h2>

              {/* Name field */}
              <FormField
                label="🧑‍🚀 Your Name"
                name="name"
                type="text"
                placeholder="Captain Explorer"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />

              {/* Email field */}
              <FormField
                label="📧 Your Email"
                name="email"
                type="email"
                placeholder="explorer@space.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              {/* Message field */}
              <div className={styles.fieldGroup}>
                <label className={styles.label}>🌌 Your Message</label>
                <textarea
                  name="message"
                  placeholder="Ask us anything about space! Or tell us your favourite planet! 🪐"
                  value={formData.message}
                  onChange={handleChange}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  rows={5}
                />
                {errors.message && <span className={styles.errorMsg}>{errors.message}</span>}
              </div>

              {/* Error banner */}
              {status === 'error' && (
                <div className={styles.errorBanner}>
                  ⚠️ Connection failed! Check your backend is running and try again.
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <span className={styles.loadingBtn}>
                    <span className={styles.spinner} />
                    Transmitting...
                  </span>
                ) : (
                  '🚀 Launch Message!'
                )}
              </button>

              <p className={styles.disclaimer}>
                🔒 Your message is stored securely in our space database.
              </p>
            </form>
          )}
        </div>

        {/* Info cards */}
        <div className={styles.infoCards}>
          <InfoCard icon="⚡" title="Fast Reply" desc="We respond within 24 Earth hours!" />
          <InfoCard icon="🌌" title="Space Safe" desc="Your data travels encrypted!" />
          <InfoCard icon="👽" title="Alien Friendly" desc="Questions of all kinds welcome!" />
        </div>
      </div>
    </div>
  )
}

// ---- Sub-components ----

function FormField({ label, name, type, placeholder, value, onChange, error }) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
        autoComplete="off"
      />
      {error && <span className={styles.errorMsg}>{error}</span>}
    </div>
  )
}

function SuccessMessage({ onReset }) {
  return (
    <div className={styles.successMessage}>
      <div className={styles.successIcon}>🎉</div>
      <h2 className={styles.successTitle}>Message Launched!</h2>
      <p className={styles.successText}>
        Your transmission has been received at Mission Control!
        Our space crew will get back to you soon. 🚀
      </p>
      <div className={styles.successRockets}>
        {['🚀','⭐','🌟','✨','🚀'].map((e, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.2}s` }}>{e}</span>
        ))}
      </div>
      <button className={styles.resetBtn} onClick={onReset}>
        📨 Send Another Message
      </button>
    </div>
  )
}

function InfoCard({ icon, title, desc }) {
  return (
    <div className={styles.infoCard}>
      <span className={styles.infoIcon}>{icon}</span>
      <h3 className={styles.infoTitle}>{title}</h3>
      <p className={styles.infoDesc}>{desc}</p>
    </div>
  )
}

export default Contact
