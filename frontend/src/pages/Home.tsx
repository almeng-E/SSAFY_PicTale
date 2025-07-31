import BaseLayout from '../components/layouts/BaseLayout'

function Home() {
  return (
    <BaseLayout>
      <div style={{ padding: '2rem' }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>홈 페이지</h1>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          이 페이지는 <strong>BaseLayout을 사용</strong>합니다.<br/>
          현재 중앙의 Content 영역에 표시되고 있습니다.
        </p>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          backgroundColor: 'white', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>BaseLayout 구조:</h3>
          <ul style={{ color: '#666', lineHeight: '1.8' }}>
            <li>🔵 상단: Header (3개 섹션)</li>
            <li>🟡 중앙: Content 영역 (현재 위치)</li>
            <li>🔴 하단: Control Bar</li>
          </ul>
        </div>
      </div>
    </BaseLayout>
  )
}

export default Home
