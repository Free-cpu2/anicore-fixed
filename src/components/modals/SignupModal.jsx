// src/components/Modals/SignupModal.jsx
import { useState, useRef, useEffect } from 'react'

const SignupModal = ({ onClose, onSignup, onSwitchToLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const modalRef = useRef(null)

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutsideModal = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutsideModal)
    return () => document.removeEventListener('mousedown', handleClickOutsideModal)
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username && password && email) {
      onSignup({ username, email })
      setUsername('')
      setPassword('')
      setEmail('')
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal" ref={modalRef}>
        <div className="modal-header">
          <h2>Sign Up</h2>
          <button className="close-modal" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="signup-username">Username</label>
            <input
              type="text"
              id="signup-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="signup-password">Password</label>
            <input
              type="password"
              id="signup-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-log-in">Sign Up</button>
          </div>
          <p className="form-switch">
            Already have an account? <a href="#" onClick={(e) => {
              e.preventDefault()
              onSwitchToLogin()
            }}>Log In</a>
          </p>
        </form>
      </div>
    </div>
  )
}

export default SignupModal