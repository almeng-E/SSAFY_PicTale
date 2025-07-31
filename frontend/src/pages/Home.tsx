import { useState } from 'react'
import BaseLayout from '../components/layouts/BaseLayout'
import TestModal from '../components/modals/TestModal'

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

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

        {/* 모달 테스트 섹션 */}
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f0f8ff',
          borderRadius: '8px',
          border: '1px solid #e0e8f0'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>모달 테스트</h3>
          <p style={{ color: '#666', marginBottom: '1rem', lineHeight: '1.6' }}>
            아래 버튼을 클릭하여 모달이 정상적으로 작동하는지 확인해보세요.
          </p>
          
          <button 
            onClick={openModal}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
          >
            🚀 테스트 모달 열기
          </button>
        </div>

        {/* 모달 컴포넌트 */}
        <TestModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </BaseLayout>
  )
}

export default Home
