import { useState } from 'react'
import { Link } from 'react-router-dom'
import BaseLayout from '../components/layouts/BaseLayout'
import TestModal from '../components/modals/TestModal'

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  // 홈 페이지 전용 헤더 컴포넌트들
  const headerLeft = (
    <button 
      style={{ 
        background: 'none', 
        border: 'none', 
        color: 'white', 
        cursor: 'pointer',
        fontSize: '1rem'
      }}
      onClick={() => alert('메뉴 클릭!')}
    >
      메뉴
    </button>
  )

  const headerCenter = (
    <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
      🏠 홈 페이지
    </div>
  )

  // 네비게이션을 직접 전달
  const headerRight = (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <button 
        style={{ 
          background: 'rgba(255,255,255,0.2)', 
          border: 'none', 
          color: 'white',
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
        onClick={openModal}
      >
        ✨ 모달
      </button>
      <button 
        style={{ 
          background: 'rgba(255,255,255,0.2)', 
          border: 'none', 
          color: 'white',
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
        onClick={() => alert('설정 클릭!')}
      >
        ⚙️ 설정
      </button>
      <Link to="/" style={{
        color: 'white',
        padding: '0.4rem 0.8rem',
        borderRadius: '4px',
        background: 'rgba(255,255,255,0.1)',
        textDecoration: 'none'
      }}>홈</Link>
      <Link to="/about" style={{
        color: 'white',
        padding: '0.4rem 0.8rem',
        borderRadius: '4px',
        background: 'rgba(255,255,255,0.1)',
        textDecoration: 'none'
      }}>소개</Link>
      <Link to="/focus" style={{
        color: 'white',
        padding: '0.4rem 0.8rem',
        borderRadius: '4px',
        background: 'rgba(255,255,255,0.1)',
        textDecoration: 'none'
      }}>집중</Link>
      <Link to="/center" style={{
        color: 'white',
        padding: '0.4rem 0.8rem',
        borderRadius: '4px',
        background: 'rgba(255,255,255,0.1)',
        textDecoration: 'none'
      }}>중앙</Link>
    </div>
  )

  // 홈 페이지 전용 사이드바
  const leftSidebar = (
    <div style={{ 
      background: 'linear-gradient(45deg, #ff6b6b, #ee5a52)',
      color: 'white',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <div>🔥</div>
      <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>핫이슈</div>
    </div>
  )

  const rightSidebar = (
    <div style={{ 
      background: 'linear-gradient(45deg, #4ecdc4, #44a08d)',
      color: 'white',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <div>📊</div>
      <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>통계</div>
    </div>
  )

  // 홈 페이지 전용 푸터 (JSX가 아니라 함수 외부에서 정의)
  const footerItems = [
    <span key="home" onClick={() => alert('커스텀 클릭!')} style={{ cursor: 'pointer' }}>커스텀</span>,
    <span key="search" onClick={() => alert('푸터 클릭!')} style={{ cursor: 'pointer' }}>푸터</span>,
    <span key="notification" onClick={() => alert('이렇게 클릭!')} style={{ cursor: 'pointer' }}>이렇게</span>
  ]

  return (
    <BaseLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      headerRight={headerRight}
      leftSidebar={leftSidebar}
      rightSidebar={rightSidebar}
      footerItems={footerItems}
    >
      <div style={{ padding: '2rem' }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>홈 : 슬롯 기반 BaseLayout 테스트</h1>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          이제 <strong>슬롯 기반 BaseLayout</strong>을 사용합니다!<br/>
          각 영역(헤더, 사이드바, 푸터)을 페이지별로 커스터마이징할 수 있습니다.
        </p>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          backgroundColor: 'white', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>슬롯 기반 레이아웃 장점:</h3>
          <ul style={{ color: '#666', lineHeight: '1.8' }}>
            <li>🎯 <strong>유연성</strong>: 페이지별로 다른 헤더/푸터 구성</li>
            <li>🔧 <strong>재사용성</strong>: 하나의 BaseLayout으로 다양한 디자인</li>
            <li>🎨 <strong>커스터마이징</strong>: 각 슬롯에 맞춤형 컴포넌트 전달</li>
            <li>🧩 <strong>조합성</strong>: Props로 간편한 레이아웃 조립</li>
          </ul>
        </div>

        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f0f8ff',
          borderRadius: '8px',
          border: '1px solid #e0e8f0'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>현재 홈페이지의 슬롯들:</h3>
          <ul style={{ color: '#666', lineHeight: '1.6' }}>
            <li>🍔 <strong>headerLeft</strong>: 메뉴 버튼</li>
            <li>🏠 <strong>headerCenter</strong>: 홈 페이지 타이틀</li>
            <li>✨ <strong>headerRight</strong>: 모달, 설정 버튼</li>
            <li>🔥 <strong>leftSidebar</strong>: 핫이슈 영역</li>
            <li>📊 <strong>rightSidebar</strong>: 통계 영역</li>
            <li>🏠🔍🔔👤 <strong>footerItems</strong>: 커스텀 네비게이션</li>
          </ul>
        </div>

        {/* 모달 컴포넌트 */}
        <TestModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </BaseLayout>
  )
}

export default Home
