import React from 'react'
import { Link } from 'react-router-dom'
import './TextButton.css'

interface ToLoginButtonProps {
  label: string
  className?: string
  type?: 'button' | 'link'
  to?: string
  onClick?: () => void
}

const ToLoginButton: React.FC<ToLoginButtonProps> = ({
  label,
  type = 'button',
  to = '/',
  onClick,
}) => {
  if (type === 'link') {
    return (
      <Link to={to} className="to-login-button" onClick={onClick}>
        {label}
      </Link>
    )
  }

  return (
    <button className="to-login-button" onClick={onClick}>
      {label}
    </button>
  )
}

export default ToLoginButton
