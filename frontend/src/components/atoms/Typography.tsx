import React from 'react';
import styles from './Typography.module.css';

// Typography 타입 정의
export type TypographyVariant = 
  // Headings - 제목
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  // Body Text - 본문
  | 'body1' | 'body2' | 'bodySmall'
  // UI Text - UI 요소
  | 'button' | 'buttonSmall' | 'label' | 'caption'
  // Special Text - 특수 텍스트
  | 'display' | 'subtitle' | 'overline';

export type TypographyColor = 
  | 'primary' 
  | 'secondary' 
  | 'disabled' 
  | 'error' 
  | 'warning' 
  | 'success'
  | 'white'
  | 'black';

export type TypographyAlign = 'left' | 'center' | 'right' | 'justify';

export type TypographyWeight = 'light' | 'regular' | 'medium' | 'semibold' | 'bold';

export interface TypographyProps {
  /** 텍스트 변형 스타일 */
  variant?: TypographyVariant;
  /** 텍스트 색상 */
  color?: TypographyColor;
  /** 텍스트 정렬 */
  align?: TypographyAlign;
  /** 폰트 굵기 */
  weight?: TypographyWeight;
  /** HTML 태그 오버라이드 */
  component?: keyof JSX.IntrinsicElements;
  /** 추가 클래스명 */
  className?: string;
  /** 자식 요소 */
  children: React.ReactNode;
  /** 기타 HTML 속성 */
  [key: string]: any;
}

const Typography: React.FC<TypographyProps> = ({
  variant = 'body1',
  color = 'primary',
  align = 'left',
  weight,
  component,
  className = '',
  children,
  ...props
}) => {
  // 기본 HTML 태그 매핑
  const getDefaultComponent = (variant: TypographyVariant): keyof JSX.IntrinsicElements => {
    const componentMap: Record<TypographyVariant, keyof JSX.IntrinsicElements> = {
      // Headings - 제목
      h1: 'h1',
      h2: 'h2', 
      h3: 'h3',
      h4: 'h4',
      h5: 'h5',
      h6: 'h6',
      display: 'h1',
      subtitle: 'h2',
      
      // Body Text - 본문
      body1: 'p',
      body2: 'p',
      bodySmall: 'p',
      
      // UI Text - UI 요소
      button: 'span',
      buttonSmall: 'span',
      label: 'label',
      caption: 'span',
      overline: 'span',
    };
    return componentMap[variant] || 'p';
  };

  const Component = component || getDefaultComponent(variant);
  
  // CSS 클래스 조합
  const classNames = [
    styles.typography,
    styles[variant],
    styles[`color-${color}`],
    styles[`align-${align}`],
    weight && styles[`weight-${weight}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <Component className={classNames} {...props}>
      {children}
    </Component>
  );
};

// ==============================================
// Headings - 제목 컴포넌트들
// ==============================================

export const Display: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="display" {...props} />
);

export const H1: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="h1" {...props} />
);

export const H2: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="h2" {...props} />
);

export const H3: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="h3" {...props} />
);

export const H4: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="h4" {...props} />
);

export const H5: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="h5" {...props} />
);

export const H6: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="h6" {...props} />
);

export const Subtitle: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="subtitle" {...props} />
);

// ==============================================
// Body Text - 본문 컴포넌트들
// ==============================================

export const Body1: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="body1" {...props} />
);

export const Body2: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="body2" {...props} />
);

export const BodySmall: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="bodySmall" {...props} />
);

// ==============================================
// UI Text - UI 요소 컴포넌트들
// ==============================================

export const ButtonText: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="button" {...props} />
);

export const ButtonSmallText: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="buttonSmall" {...props} />
);

export const Label: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="label" {...props} />
);

export const Caption: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="caption" {...props} />
);

// ==============================================
// Special Text - 특수 텍스트 컴포넌트들
// ==============================================

export const Overline: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="overline" {...props} />
);

export default Typography;

// ==============================================
// 사용 예시
// ==============================================

/*
// 기본 사용법
<Typography variant="h1" color="primary">
  메인 제목
</Typography>

// 단축 컴포넌트 사용법
<H1 color="primary">메인 제목</H1>
<Body1 color="secondary">본문 텍스트</Body1>
<Caption color="disabled">캡션 텍스트</Caption>

// 고급 사용법
<Typography 
  variant="h2" 
  color="primary" 
  align="center"
  weight="bold"
  component="div"
  className="custom-class"
>
  커스텀 제목
</Typography>

// PicTale 앱 예시 (이미지 기반)
<Display color="primary">PicTale</Display>
<Body1 color="secondary">내 방대로 그리는 그림책 세상</Body1>
<ButtonText color="white">로그인이 필요해요!</ButtonText>
<Caption color="disabled">Quickname에 친구 추천 목록 올 예정입니다.</Caption>
*/