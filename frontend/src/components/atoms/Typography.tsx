// src/components/atoms/Typography.tsx
import React from 'react';
import styles from '../../styles/Typography.module.css';
import type { 
  TypographyProps, 
  TypographyVariant,
  SpecificTypographyProps,
  // TYPOGRAPHY_TAG_MAP,
  // TYPOGRAPHY_DEFAULT_COLORS,
  // TYPOGRAPHY_DEFAULT_ALIGN,
  // TYPOGRAPHY_BORDERED_VARIANTS
} from '../../types/typography';

// 유틸리티 함수들
const getDefaultComponent = (variant: TypographyVariant): keyof JSX.IntrinsicElements => {
  const componentMap: Record<TypographyVariant, keyof JSX.IntrinsicElements> = {
    // Titles
    titleL: 'h1',
    titleM: 'h1',
    titleS: 'h1',
    
    // Subtitles
    subtitle1: 'h2',
    subtitle2: 'h2', 
    subtitle3: 'h2',
    
    // Headings
    h1Modal: 'h1',
    h1Alarm: 'h1',
    h2: 'h2',
    h2Menu: 'h2',
    h3: 'h3',
    h4Black: 'h4',
    h4White: 'h4',
    
    // Body & Content
    body: 'p',
    helper: 'span',
    
    // UI Elements
    label: 'label',
    caption: 'span',
    captionAlarm: 'span',
    captionCover: 'span',
    badge: 'span',
  };
  return componentMap[variant] || 'p';
};

const shouldHaveBorder = (variant: TypographyVariant): boolean => {
  return ['subtitle3', 'h2Menu', 'h3', 'captionCover', 'badge'].includes(variant);
};

// 메인 Typography 컴포넌트
const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color = 'primary',
  align = 'center',
  component,
  className = '',
  bordered,
  children,
  ...props
}) => {
  const Component = component || getDefaultComponent(variant);
  
  // 보더 적용 여부 결정 (props로 전달되거나 variant에 따라 자동)
  const hasBorder = bordered !== undefined ? bordered : shouldHaveBorder(variant);
  
  // CSS 클래스 조합
  const classNames = [
    styles.typography,
    styles[variant],
    color !== 'primary' && styles[`color-${color}`],
    align !== 'center' && styles[`align-${align}`],
    hasBorder && styles.bordered,
    className
  ].filter(Boolean).join(' ');

  return (
    <Component className={classNames} {...props}>
      {children}
    </Component>
  );
};

// ==============================================
// Titles - 메인 타이틀 컴포넌트들
// ==============================================

export const TitleL: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="titleL" {...props} />
);

export const TitleM: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="titleM" {...props} />
);

export const TitleS: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="titleS" {...props} />
);

// ==============================================
// Subtitles - 서브타이틀 컴포넌트들
// ==============================================

export const Subtitle1: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="subtitle1" {...props} />
);

export const Subtitle2: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="subtitle2" {...props} />
);

export const Subtitle3: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="subtitle3" {...props} />
);

// ==============================================
// Headings - 제목 컴포넌트들
// ==============================================

export const H1Modal: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h1Modal" {...props} />
);

export const H1Alarm: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h1Alarm" {...props} />
);

export const H2: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h2" {...props} />
);

export const H2Menu: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h2Menu" {...props} />
);

export const H3: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h3" {...props} />
);

export const H4Black: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h4Black" color="black" {...props} />
);

export const H4White: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="h4White" color="white" {...props} />
);

// ==============================================
// Body & Content - 본문 컴포넌트들
// ==============================================

export const Body: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="body" {...props} />
);

export const Helper: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="helper" color="white" align="right" {...props} />
);

// ==============================================
// UI Elements - UI 요소 컴포넌트들
// ==============================================

export const Label: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="label" color="black" {...props} />
);

export const Caption: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="caption" color="white" {...props} />
);

export const CaptionAlarm: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="captionAlarm" color="black" {...props} />
);

export const CaptionCover: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="captionCover" color="white" {...props} />
);

export const Badge: React.FC<SpecificTypographyProps> = (props) => (
  <Typography variant="badge" color="white" {...props} />
);

export default Typography;

// 타입도 함께 export
export type { TypographyProps, SpecificTypographyProps } from '../../types/typography';