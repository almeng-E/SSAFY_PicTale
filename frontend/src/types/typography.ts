// Typography 변형 타입 (PicTale 디자인 시스템 기반)
export type TypographyVariant = 
  // Titles - 메인 타이틀
  | 'titleL'      // 대형 타이틀 (128px, Cafe24 Moyamoya)
  | 'titleM'      // 중형 타이틀 (96px, Cafe24 Moyamoya)
  | 'titleS'      // 소형 타이틀 (64px, Cafe24 Ssurround)
  
  // Subtitles - 서브타이틀  
  | 'subtitle1'   // 그라디언트 서브타이틀 (48px, Cafe24 Ssurround)
  | 'subtitle2'   // 흰색 서브타이틀 (48px, Cafe24 Ssurround)
  | 'subtitle3'   // 보더가 있는 서브타이틀 (48px, Cafe24 Ssurround + 보더)
  
  // Headings - 제목들
  | 'h1Modal'     // 모달용 H1 (40px, Cafe24 Ssurround)
  | 'h1Alarm'     // 알람용 H1 (40px, Cafe24 Ssurround)
  | 'h2'          // 기본 H2 (40px, Cafe24 Ssurround)
  | 'h2Menu'      // 메뉴용 H2 (40px, Cafe24 Ssurround + 갈색 보더)
  | 'h3'          // H3 (36px, Cafe24 Ssurround + 보라 보더)
  | 'h4Black'     // 검정 H4 (32px, Cafe24 Ssurround)
  | 'h4White'     // 흰색 H4 (32px, Cafe24 Ssurround)
  
  // Body & Content - 본문
  | 'body'        // 본문 텍스트 (24px, KoPubWorldBatang)
  | 'helper'      // 도움말 텍스트 (20px, KoPubWorldDotum)
  
  // UI Elements - UI 요소
  | 'label'       // 폼 라벨 (48px, GangwonEduPower)
  | 'caption'     // 기본 캡션 (24px, Cafe24 Ssurround)
  | 'captionAlarm'  // 알람 캡션 (24px, Cafe24 Ssurround)
  | 'captionCover'  // 커버 캡션 (24px, Cafe24 Ssurround + 보더)
  | 'badge';      // 배지 (20px, Cafe24 Ssurround + 보더)

// Typography 색상 타입
export type TypographyColor = 
  | 'primary'     // 기본 검정 (#000000)
  | 'white'       // 흰색 (#FFFFFF)
  | 'gradient'    // 그라디언트 (보라-청록)
  | 'black';      // 검정 강조

// Typography 정렬 타입
export type TypographyAlign = 
  | 'left' 
  | 'center' 
  | 'right';

// Typography 컴포넌트 Props 인터페이스
export interface TypographyProps {
  /** 텍스트 변형 스타일 */
  variant?: TypographyVariant;
  
  /** 텍스트 색상 */
  color?: TypographyColor;
  
  /** 텍스트 정렬 */
  align?: TypographyAlign;
  
  /** HTML 태그 오버라이드 */
  component?: keyof JSX.IntrinsicElements;
  
  /** 추가 클래스명 */
  className?: string;
  
  /** 보더 표시 여부 (variant에 따라 자동 적용) */
  bordered?: boolean;
  
  /** 자식 요소 */
  children: React.ReactNode;
  
  /** 기타 HTML 속성 */
  [key: string]: any;
}

// 개별 컴포넌트용 Props 타입 (variant 제외)
export type SpecificTypographyProps = Omit<TypographyProps, 'variant'>;

// Typography 변형별 기본 HTML 태그 매핑
export const TYPOGRAPHY_TAG_MAP: Record<TypographyVariant, keyof JSX.IntrinsicElements> = {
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

// Typography 변형별 기본 색상 매핑
export const TYPOGRAPHY_DEFAULT_COLORS: Partial<Record<TypographyVariant, TypographyColor>> = {
  titleL: 'gradient',
  titleM: 'white',
  titleS: 'white',
  subtitle1: 'gradient',
  subtitle2: 'white',
  subtitle3: 'white',
  h1Modal: 'white',
  h1Alarm: 'white',
  h2: 'white',
  h2Menu: 'white',
  h3: 'white',
  h4Black: 'black',
  h4White: 'white',
  body: 'primary',
  helper: 'white',
  label: 'black',
  caption: 'white',
  captionAlarm: 'black',
  captionCover: 'white',
  badge: 'white',
};

// Typography 변형별 기본 정렬 매핑
export const TYPOGRAPHY_DEFAULT_ALIGN: Partial<Record<TypographyVariant, TypographyAlign>> = {
  helper: 'right',
  h4White: 'right',
  // 나머지는 기본값 'center' 사용
};

// Typography 변형별 보더 여부 매핑
export const TYPOGRAPHY_BORDERED_VARIANTS: Set<TypographyVariant> = new Set([
  'subtitle3',
  'h2Menu',
  'h3',
  'captionCover',
  'badge'
]);

/**
 * Typography 사용 가이드
 * 
 * @example
 * ```tsx
 * import { Typography, TitleL, Subtitle1 } from '@/components/atoms/Typography';
 * 
 * // 기본 사용법
 * <Typography variant="titleL" color="gradient">PicTale</Typography>
 * 
 * // 단축 컴포넌트 사용법
 * <TitleL>PicTale</TitleL>
 * <Subtitle1>내 방대로 그리는 그림책 세상</Subtitle1>
 * 
 * // 커스텀 사용법
 * <Typography 
 *   variant="h2" 
 *   color="white" 
 *   align="left"
 *   component="div"
 *   className="custom-class"
 * >
 *   커스텀 제목
 * </Typography>
 * ```
 */