import { Link } from 'react-router-dom'
import BaseLayout from '../components/layouts/BaseLayout'

function About() {
  const headerCenter = "ℹ️ 소개 페이지"

  const headerRight = (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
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

  const leftSidebar = (
    <div style={{ 
      background: 'linear-gradient(45deg, #667eea, #764ba2)',
      color: 'white',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <div>📖</div>
      <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>정보</div>
    </div>
  )

  const rightSidebar = (
    <div style={{ 
      background: 'linear-gradient(45deg, #f093fb, #f5576c)',
      color: 'white',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <div>📞</div>
      <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>연락처</div>
    </div>
  )

  return (
    <BaseLayout
      headerCenter={headerCenter}
      headerRight={headerRight}
      leftSidebar={leftSidebar}
      rightSidebar={rightSidebar}
    >
      <div style={{ padding: '2rem' }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>소개 페이지</h1>
        <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '2rem' }}>
          이 페이지는 <strong>기본값을 활용한 슬롯 BaseLayout</strong>입니다.<br/>
          일부 슬롯만 커스터마이징하고 나머지는 기본값을 사용합니다.
        </p>
        
        <div style={{ 
          padding: '1.5rem', 
          backgroundColor: 'white', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>슬롯 활용 예시:</h3>
          <ul style={{ color: '#666', lineHeight: '1.8' }}>
            <li>📖 <strong>headerCenter</strong>: "ℹ️ 소개 페이지"로 커스터마이징</li>
            <li>📖 <strong>leftSidebar</strong>: 정보 아이콘으로 커스터마이징</li>
            <li>📞 <strong>rightSidebar</strong>: 연락처 아이콘으로 커스터마이징</li>
            <li>⚙️ <strong>headerLeft, headerRight</strong>: 기본값 사용</li>
            <li>🏠 <strong>footerItems</strong>: 기본값 사용</li>
          </ul>
        </div>
        
        <div style={{ 
          padding: '1.5rem', 
          backgroundColor: '#f0f8ff', 
          borderRadius: '8px',
          border: '1px solid #e0e8f0'
        }}>
          <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>회사 소개</h4>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            우리 회사는 혁신적인 웹 애플리케이션을 개발합니다. 
            React와 TypeScript를 활용하여 슬롯 기반의 유연한 레이아웃 시스템을 구현했습니다.
          </p>
        </div>
      </div>
    </BaseLayout>
  )
}

export default About
