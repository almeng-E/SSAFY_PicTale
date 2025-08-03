// 수정중입니다

import React from 'react'
import { Link } from 'react-router-dom'
import './IconLabelButton.css'

interface IconLabelButtonProps {
  label: string
  icon: React.ReactNode
  type?: 'button' | 'link'
  to?: string
  onClick?: () => void
  variant?: 'purple' | 'white'
}

const IconLabelButton: React.FC<IconLabelButtonProps> = ({
  label,
  icon,
  type = 'button',
  to = '/',
  onClick,
  variant = 'purple',
}) => {
  const content = (
    <div className="icon-label-button">
      <div className={`icon-circle ${variant}`}>
        {icon}
      </div>
      <div className="icon-label-text">{label}</div>
    </div>
  )

  if (type === 'link') {
    return (
      <Link to={to} className="icon-label-wrapper">
        {content}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className="icon-label-wrapper">
      {content}
    </button>
  )
}

export default IconLabelButton
