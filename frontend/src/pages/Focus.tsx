// src/pages/Focus.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import FocusLayout from '../components/layouts/FocusLayout';
import TestModal from '../components/modals/TestModal';

export default function Focus() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <FocusLayout
      headerLeft={
        <button 
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'white', 
            cursor: 'pointer' 
          }}
          onClick={() => alert('메뉴')}
        >
          ☰ 메뉴
        </button>
      }
      headerCenter="🎯 집중 모드"
      headerRight={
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
      }
    >
      <div style={{ padding: '2rem' }}>
        <h1 style={{ color: '#333', marginBottom: '2rem' }}>집중 모드 페이지</h1>
        
        <div style={{ 
          backgroundColor: '#f8f9fa',
          padding: '2rem',
          borderRadius: '8px',
          marginBottom: '2rem'
        }}>
          <h2 style={{ color: '#495057', marginBottom: '1rem' }}>FocusLayout 특징</h2>
          <ul style={{ color: '#6c757d', lineHeight: '1.8' }}>
            <li>사이드바가 없어서 콘텐츠에 집중할 수 있음</li>
            <li>전체 화면 너비를 활용</li>
            <li>BaseLayout과 동일한 헤더/푸터 구조</li>
          </ul>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          모달 테스트
        </button>
      </div>

      <TestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </FocusLayout>
  );
}
