import React from 'react'
import { Link } from 'react-router-dom'
import './TextButton.css'

interface TextButtonProps {
  label: string
  className?: string
  type?: 'button' | 'link'
  to?: string
  onClick?: () => void
}

const TextButton: React.FC<TextButtonProps> = ({
  label,
  type = 'button',
  to = '/',
  onClick,
}) => {
  if (type === 'link') {
    return (
      <Link to={to} className="text-button">
        {label}
      </Link>
    )
  }

  return (
    <button className="text-button" onClick={onClick}>
      {label}
    </button>
  )
}

export default TextButton
