import React from 'react'
import IconLabelButton from '@/components/atoms/IconLabelButton'

import { ReactComponent as NotificationIcon } from '@/assets/icons/Btn_Notifications.svg?react'
import { ReactComponent as ReportIcon } from '@/assets/icons/Btn_Report.svg?react'


const IconLabelTestPage = () => {
  const handleReport = () => {
    alert('신고하기 버튼 클릭됨')
  }

  return (
    <div
      style={{
        display: 'flex',
        gap: '40px',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#222',
      }}
    >
      <IconLabelButton
        label="소식함"
        icon={<NotificationIcon />}
        type="link"
        to="/notifications"
        variant="purple"
      />
      <IconLabelButton
        label="신고하기"
        icon={<ReportIcon />}
        type="button"
        onClick={handleReport}
        variant="white"
      />
    </div>
  )
}

export default IconLabelTestPage
