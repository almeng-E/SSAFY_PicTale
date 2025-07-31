import React from 'react';
import { Link } from 'react-router-dom';
import CenterLayout from '../components/layouts/CenterLayout';

export default function Center() {
  const leftSlot = (
    <div>
      <h3 style={{ color: '#495057', marginBottom: '1rem' }}>왼쪽 영역</h3>
      <p>얘는 header가 없어요!!</p>
        <Link to="/" style={{
            color: '#007bff',
            textDecoration: 'none',
            fontWeight: 'bold'
        }}>홈으로</Link>
    </div>
  );

  const centerSlot = (
    <div>
      <h1 style={{ color: '#333', marginBottom: '2rem' }}>CenterLayout 테스트</h1>
      
      <div style={{ 
        backgroundColor: '#f8f9fa',
        padding: '2rem',
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#495057', marginBottom: '1rem' }}>1:2:1 레이아웃</h2>
        <p style={{ color: '#6c757d', lineHeight: '1.8' }}>
          이 레이아웃은 <strong>1:2:1 비율</strong>로 3개 영역을 나눕니다.<br/>
          가운데 영역이 가장 넓어서 메인 콘텐츠에 집중할 수 있습니다.
        </p>
      </div>

      <div style={{ 
        backgroundColor: '#fff3cd',
        padding: '1.5rem',
        borderRadius: '8px',
        border: '1px solid #ffeaa7'
      }}>
        <h3 style={{ color: '#856404', marginBottom: '1rem' }}>사용 사례</h3>
        <ul style={{ color: '#856404', lineHeight: '1.6' }}>
          <li>대시보드 레이아웃</li>
          <li>블로그 포스트 + 사이드바</li>
          <li>어드민 패널</li>
          <li>채팅 인터페이스</li>
        </ul>
      </div>
    </div>
  );

  const rightSlot = (
    <div>
      <h3 style={{ color: '#495057', marginBottom: '1rem' }}>오른쪽 영역</h3>
      
    </div>
  );

  return (
    <CenterLayout
      leftSlot={leftSlot}
      centerSlot={centerSlot}
      rightSlot={rightSlot}
    />
  );
}