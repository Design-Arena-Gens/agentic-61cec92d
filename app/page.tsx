'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import styles from './page.module.css'

interface Reservation {
  id: string
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: number
  specialRequests: string
}

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  })

  const [reservations, setReservations] = useState<Reservation[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [showReservations, setShowReservations] = useState(false)

  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newReservation: Reservation = {
      id: Date.now().toString(),
      ...formData
    }

    setReservations([...reservations, newReservation])
    setSubmitted(true)

    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: 2,
        specialRequests: ''
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const deleteReservation = (id: string) => {
    setReservations(reservations.filter(r => r.id !== id))
  }

  const getTodayDate = () => {
    return format(new Date(), 'yyyy-MM-dd')
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>🍽️ Restaurant Reservations</h1>
          <p className={styles.subtitle}>Book your table in seconds</p>
        </header>

        {submitted && (
          <div className={styles.successMessage}>
            ✓ Reservation confirmed! We look forward to seeing you.
          </div>
        )}

        <div className={styles.content}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={getTodayDate()}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="time">Time *</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="guests">Guests *</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="specialRequests">Special Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Dietary restrictions, celebration, etc."
                rows={3}
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Book Table
            </button>
          </form>

          <div className={styles.sidebar}>
            <div className={styles.infoCard}>
              <h3>📍 Location</h3>
              <p>123 Main Street</p>
              <p>Downtown, City 12345</p>
            </div>

            <div className={styles.infoCard}>
              <h3>⏰ Hours</h3>
              <p>Lunch: 11:00 AM - 2:30 PM</p>
              <p>Dinner: 5:00 PM - 10:00 PM</p>
            </div>

            <div className={styles.infoCard}>
              <h3>📞 Contact</h3>
              <p>Phone: (555) 123-4567</p>
              <p>Email: info@restaurant.com</p>
            </div>

            <button
              className={styles.viewButton}
              onClick={() => setShowReservations(!showReservations)}
            >
              {showReservations ? 'Hide' : 'View'} Reservations ({reservations.length})
            </button>
          </div>
        </div>

        {showReservations && reservations.length > 0 && (
          <div className={styles.reservationsList}>
            <h2>Current Reservations</h2>
            <div className={styles.reservationsGrid}>
              {reservations.map(reservation => (
                <div key={reservation.id} className={styles.reservationCard}>
                  <div className={styles.reservationHeader}>
                    <h3>{reservation.name}</h3>
                    <button
                      onClick={() => deleteReservation(reservation.id)}
                      className={styles.deleteButton}
                    >
                      ✕
                    </button>
                  </div>
                  <p><strong>Date:</strong> {reservation.date}</p>
                  <p><strong>Time:</strong> {reservation.time}</p>
                  <p><strong>Guests:</strong> {reservation.guests}</p>
                  <p><strong>Phone:</strong> {reservation.phone}</p>
                  <p><strong>Email:</strong> {reservation.email}</p>
                  {reservation.specialRequests && (
                    <p><strong>Special Requests:</strong> {reservation.specialRequests}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
