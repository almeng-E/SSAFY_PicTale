// src/components/modals/ParentVerificationModal.tsx
import React, { useState, useEffect } from 'react';
import Modal from './Modal';

// 이미지 import
import CalculatorBg from '../../assets/backgrounds/ui/Calculator.svg';
import Button0 from '../../assets/icons/Btn_0.svg';
import Button1 from '../../assets/icons/Btn_1.svg';
import Button2 from '../../assets/icons/Btn_2.svg';
import Button3 from '../../assets/icons/Btn_3.svg';
import Button4 from '../../assets/icons/Btn_4.svg';
import Button5 from '../../assets/icons/Btn_5.svg';
import Button6 from '../../assets/icons/Btn_6.svg';
import Button7 from '../../assets/icons/Btn_7.svg';
import Button8 from '../../assets/icons/Btn_8.svg';
import Button9 from '../../assets/icons/Btn_9.svg';
import ButtonErase from '../../assets/icons/Btn_Erase.svg';
import ButtonC from '../../assets/icons/Btn_C.svg';

type ParentVerificationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

const ParentVerificationModal: React.FC<ParentVerificationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isError, setIsError] = useState(false);

  // 숫자 버튼 이미지 매핑
  const numberButtonImages = {
    0: Button0,
    1: Button1,
    2: Button2,
    3: Button3,
    4: Button4,
    5: Button5,
    6: Button6,
    7: Button7,
    8: Button8,
    9: Button9,
  };

  useEffect(() => {
    if (isOpen) {
      generateNewProblem();
      setUserAnswer('');
      setIsError(false);
    }
  }, [isOpen]);

  const generateNewProblem = () => {
    const n1 = Math.floor(Math.random() * 20) + 1;
    const n2 = Math.floor(Math.random() * 20) + 1;
    setNum1(n1);
    setNum2(n2);
  };

  const handleNumberClick = (num: number) => {
    if (userAnswer.length < 3) { // 최대 3자리까지만
      setUserAnswer(prev => prev + num.toString());
      setIsError(false);
    }
  };

  const handleClearClick = () => {
    setUserAnswer('');
    setIsError(false);
  };

  const handleBackspaceClick = () => {
    setUserAnswer(prev => prev.slice(0, -1));
    setIsError(false);
  };

  const handleSubmit = () => {
    const correctAnswer = num1 + num2;
    const answer = parseInt(userAnswer);

    if (isNaN(answer) || userAnswer === '') {
      setIsError(true);
      return;
    }

    if (answer === correctAnswer) {
      onSuccess();
    } else {
      setIsError(true);
      // 잠시 후 새로운 문제 생성
      setTimeout(() => {
        generateNewProblem();
        setUserAnswer('');
        setIsError(false);
      }, 1000);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal onClose={onClose}>
      <div
        style={{
          position: 'relative',
          width: 'min(90vw, 580px)',
          height: 'min(80vh, 780px)',
          backgroundImage: `url(${CalculatorBg})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* 계산 문제 디스플레이 영역 */}
        <div
          style={{
            position: 'absolute',
            top: 'min(8vh, 90px)',
            width: 'min(72vw, 420px)',
            height: 'min(11.5vh, 90px)',
            backgroundColor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'min(8vw, 48px)',
            fontWeight: 'bold',
          }}
        >
          {num1} + {num2} = {userAnswer || '...'}
        </div>

        {/* 숫자 버튼 그리드 */}
        <div
          style={{
            position: 'absolute',
            top: '175px',
            width: '380px',
            height: '440px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '10px',
            padding: '15px',
          }}
        >
          {/* 첫 번째 줄: 7, 8, 9, × */}
          <button
            onClick={() => handleNumberClick(7)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[7]} alt="7" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={() => handleNumberClick(8)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[8]} alt="8" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={() => handleNumberClick(9)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[9]} alt="9" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={handleClearClick}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={ButtonC} alt="C" style={{ width: '100%', height: '100%' }} />
          </button>

          {/* 두 번째 줄: 4, 5, 6, - */}
          <button
            onClick={() => handleNumberClick(4)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[4]} alt="4" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={() => handleNumberClick(5)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[5]} alt="5" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={() => handleNumberClick(6)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[6]} alt="6" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={handleBackspaceClick}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={ButtonErase} alt="Erase" style={{ width: '100%', height: '100%' }} />
          </button>

          {/* 세 번째 줄: 1, 2, 3 */}
          <button
            onClick={() => handleNumberClick(1)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[1]} alt="1" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={() => handleNumberClick(2)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[2]} alt="2" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
            onClick={() => handleNumberClick(3)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src={numberButtonImages[3]} alt="3" style={{ width: '100%', height: '100%' }} />
          </button>

          {/* 네 번째 줄: 0 */}
          <button
            onClick={() => handleNumberClick(0)}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              gridColumn: 'span 2' // 0 버튼이 2칸을 차지
            }}
          >
            <img src={numberButtonImages[0]} alt="0" style={{ width: '100%', height: '100%' }} />
          </button>
          <button
          onClick={handleSubmit}
          style={{
            gridColumn: 'span 2',
            border: 'none', 
            fontFamily: "'Cafe24 Ssurround', sans-serif",
            cursor: 'pointer',
            fontSize: '40px',
            fontWeight: 'bold',
            color: '#7B52B8',
            background: '#FFDDC3',
            textAlign: 'center',
            borderRadius: '15px',
            height: '63px',
            marginTop: '17px',
          }}
          >
            확 인
          </button>
        </div>

        {/* 하단 안내 메시지 */}
        <div
          style={{
            fontFamily: "'Cafe24 Ssurround', sans-serif",
            position: 'absolute',
            bottom: '5%',
            fontSize: '32px',
            fontWeight: 'bold',
            color: isError ? '#ff4444' : '#FFF',
            textAlign: 'center',
          }}
        >
          {isError ? '틀렸습니다. 다시 시도해주세요.' : '부모님의 확인이 필요해요.'}
        </div>
      </div>
    </Modal>
  );
};

export default ParentVerificationModal;