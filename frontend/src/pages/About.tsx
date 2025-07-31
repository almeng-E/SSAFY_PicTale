import BaseLayout from '../components/layouts/BaseLayout'

function About() {
  return (
    <BaseLayout>
      <div style={{ padding: '2rem' }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>소개 페이지</h1>
        <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '2rem' }}>
          이 페이지도 <strong>BaseLayout을 사용</strong>합니다.<br/>
          모든 페이지가 동일한 레이아웃 구조를 공유합니다.
        </p>
        
        <div style={{ 
          padding: '1.5rem', 
          backgroundColor: 'white', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>페이지별 레이아웃 적용의 장점:</h3>
          <ul style={{ color: '#666', lineHeight: '1.8' }}>
            <li>✅ 유연성: 페이지마다 다른 레이아웃 선택 가능</li>
            <li>✅ 확장성: 나중에 다른 레이아웃 추가 용이</li>
            <li>✅ 모듈성: 레이아웃과 라우팅의 관심사 분리</li>
            <li>✅ 특수 페이지 처리 가능 (로그인, 404 등)</li>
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
            React와 TypeScript를 활용하여 사용자 친화적인 인터페이스를 제공합니다.
          </p>
        </div>
      </div>
    </BaseLayout>
  )
}

export default About
