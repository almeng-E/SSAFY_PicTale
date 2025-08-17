// src/components/atoms/Input.tsx
import React, { useState } from "react";
import type { InputHTMLAttributes } from "react";
import "../../styles/Input.css"; // CSS 파일 import
import { Caption } from "./Typography";

/* =========================================================
 * 기본 Input Props
 * ======================================================= */
export interface BaseInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  id: string;
  name: string;
  label?: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

/* =========================================================
 * 기본 Input 컴포넌트
 *  - value / onChange / name / id 등 모든 표준 props 전달됨
 *  - className은 컴포넌트 레벨에서 합쳐서 적용
 * ======================================================= */
export const Input = ({
  id,
  name,
  type = "text",
  label,
  error,
  helpText,
  required,
  disabled,
  className = "",
  ...props
}: BaseInputProps & { type?: string }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}

      <input
        id={id}
        name={name}
        type={type}
        disabled={disabled}
        required={required}
        className={`input-field ${error ? "input-error" : ""} ${
          disabled ? "input-disabled" : ""
        }`}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={
          error ? `${id}-error` : helpText ? `${id}-help` : undefined
        }
        {...props}
      />

      {error && (
        <p id={`${id}-error`} className="error-message">
          {error}
        </p>
      )}
      {helpText && !error && (
        <p id={`${id}-help`} className="help-text">
          {helpText}
        </p>
      )}
    </div>
  );
};

/* =========================================================
 * 로그인용 인풋
 * ======================================================= */
export const LoginIdInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="text"
    placeholder="아이디를 입력하세요"
    autoComplete="username"
  />
);

export const LoginPasswordInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="password"
    placeholder="비밀번호를 입력하세요"
    autoComplete="current-password"
  />
);

/* =========================================================
 * 회원가입/계정 관련 인풋
 * ======================================================= */
export const SignupEmailInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="email"
    placeholder="이메일을 입력하세요"
    autoComplete="email"
    className="email-input"
  />
);

export const ResetPasswordInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="password"
    placeholder="비밀번호를 입력하세요"
    autoComplete="new-password"
    className="reset-password-input"
  />
);

export const SignupPasswordInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="password"
    placeholder="비밀번호를 입력하세요"
    autoComplete="new-password"
    className="password-input"
  />
);

export const PasswordConfirmInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="password"
    placeholder="비밀번호를 다시 입력하세요"
    autoComplete="new-password"
  />
);

export const NameInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="text"
    placeholder="이름"
    autoComplete="name"
    className="small-input"
  />
);

export const NicknameInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="text"
    placeholder="별명"
    autoComplete="nickname"
    className="small-input"
  />
);

/* =========================================================
 * 생년월일 드롭다운 (년/월/일)
 *  - 외부 상태 제어(year/month/day) + 개별 onChange 콜백
 * ======================================================= */
interface BirthdateSelectProps {
  id: string;
  name: string;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  year?: string;
  month?: string;
  day?: string;
  onYearChange?: (value: string) => void;
  onMonthChange?: (value: string) => void;
  onDayChange?: (value: string) => void;
}

export const BirthdateSelect = ({
  id,
  name,
  label,
  error,
  required,
  disabled,
  year,
  month,
  day,
  onYearChange,
  onMonthChange,
  onDayChange,
}: BirthdateSelectProps) => {
  // 년도 옵션 생성 (현재 년도부터 100년 전까지)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  // 월 옵션 생성
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  // 일 옵션 생성 (선택된 년월에 따라 동적으로)
  const getDaysInMonth = (yearNum: number, monthNum: number) =>
    new Date(yearNum, monthNum, 0).getDate();

  const days =
    year && month
      ? Array.from(
          { length: getDaysInMonth(parseInt(year, 10), parseInt(month, 10)) },
          (_, i) => i + 1
        )
      : Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}

      <div className="birthdate-container">
        <select
          id={`${id}-year`}
          name={`${name}-year`}
          value={year || ""}
          onChange={(e) => onYearChange?.(e.target.value)}
          disabled={disabled}
          required={required}
          className={`select-field year-select ${error ? "input-error" : ""} ${
            disabled ? "input-disabled" : ""
          }`}
        >
          <option value="">년</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}년
            </option>
          ))}
        </select>
        <Caption>년</Caption>

        <select
          id={`${id}-month`}
          name={`${name}-month`}
          value={month || ""}
          onChange={(e) => onMonthChange?.(e.target.value)}
          disabled={disabled}
          required={required}
          className={`select-field month-select ${error ? "input-error" : ""} ${
            disabled ? "input-disabled" : ""
          }`}
        >
          <option value="">월</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {m}월
            </option>
          ))}
        </select>
        <Caption>월</Caption>

        <select
          id={`${id}-day`}
          name={`${name}-day`}
          value={day || ""}
          onChange={(e) => onDayChange?.(e.target.value)}
          disabled={disabled}
          required={required}
          className={`select-field day-select ${error ? "input-error" : ""} ${
            disabled ? "input-disabled" : ""
          }`}
        >
          <option value="">일</option>
          {days.map((d) => (
            <option key={d} value={d}>
              {d}일
            </option>
          ))}
        </select>
        <Caption>일</Caption>
      </div>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

/* =========================================================
 * 기타 폼 컴포넌트
 * ======================================================= */
export const FindPasswordEmailInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="email"
    placeholder="가입한 이메일을 입력하세요"
    autoComplete="email"
  />
);

export const AuthCodeIn = (props: Omit<BaseInputProps, "type">) => (
  <Input {...props} type="text" placeholder="인증번호를 입력하세요" />
);

interface AuthCodeInputProps extends Omit<BaseInputProps, "type"> {
  timer?: number;
  onSendCode?: () => void;
  onVerifyCode?: () => void;
  isCodeSent?: boolean;
  isVerified?: boolean;
}

export const AuthCodeInput = ({
  timer = 300, // 5분 기본값
  onSendCode,
  onVerifyCode,
  isCodeSent = false,
  isVerified = false,
  ...props
}: AuthCodeInputProps) => {
  const [timeLeft, setTimeLeft] = useState(timer);

  React.useEffect(() => {
    if (isCodeSent && timeLeft > 0 && !isVerified) {
      const interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isCodeSent, timeLeft, isVerified]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="input-group">
      {props.label && (
        <label htmlFor={props.id} className="input-label">
          {props.label}
          {props.required && <span className="required-mark">*</span>}
        </label>
      )}

      <div className="auth-input-container">
        <input
          {...props}
          type="text"
          placeholder="인증번호를 입력하세요"
          disabled={!isCodeSent || isVerified || props.disabled}
          style={{ width: "100%" }}
          className={`input-field auth-input ${
            props.error ? "input-error" : ""
          } ${
            !isCodeSent || isVerified || props.disabled ? "input-disabled" : ""
          }`}
        />
        <button
          type="button"
          onClick={isCodeSent ? onVerifyCode : onSendCode}
          disabled={isVerified || (isCodeSent && timeLeft === 0)}
          className={`auth-button ${
            isVerified || (isCodeSent && timeLeft === 0)
              ? "auth-button-disabled"
              : ""
          }`}
        >
          {isVerified ? "인증완료" : isCodeSent ? "인증확인" : "전송"}
        </button>
      </div>

      {isCodeSent && !isVerified && timeLeft > 0 && (
        <p className="timer-text">남은 시간: {formatTime(timeLeft)}</p>
      )}

      {props.error && <p className="error-message">{props.error}</p>}
    </div>
  );
};

export const ParentQuizInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="number"
    placeholder="답을 숫자로 입력하세요"
    min="0"
    step="1"
  />
);

export const ForbiddenWordInput = (props: Omit<BaseInputProps, "type">) => (
  <Input
    {...props}
    type="text"
    placeholder="금칙어를 입력하세요"
    className="forbidden-input"
  />
);

/* 신고하기 - 추가의견 (TextArea) */
interface ReportCommentProps {
  id: string;
  name: string;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  maxLength?: number;
}

export const ReportCommentInput = ({
  id,
  name,
  label,
  error,
  required,
  disabled,
  value,
  onChange,
  maxLength = 500,
}: ReportCommentProps) => {
  const currentLength = value?.length || 0;

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        rows={4}
        placeholder="추가로 신고하고 싶은 내용이 있다면 작성해주세요"
        className={`textarea-field ${error ? "input-error" : ""} ${
          disabled ? "input-disabled" : ""
        }`}
      />
      <div className="textarea-footer">
        <div className="textarea-error">
          {error && <span className="error-message">{error}</span>}
        </div>
        <span className="character-count">
          {currentLength}/{maxLength}
        </span>
      </div>
    </div>
  );
};

/* 신고 항목 선택 드롭다운 */
interface ReportCategorySelectProps {
  id: string;
  name: string;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const ReportCategorySelect = ({
  id,
  name,
  label,
  error,
  required,
  disabled,
  value,
  onChange,
}: ReportCategorySelectProps) => {
  const reportCategories = [
    { value: "spam", label: "스팸/광고" },
    { value: "inappropriate", label: "부적절한 내용" },
    { value: "harassment", label: "괴롭힘/따돌림" },
    { value: "violence", label: "폭력적 내용" },
    { value: "hate", label: "혐오 발언" },
    { value: "privacy", label: "개인정보 노출" },
    { value: "copyright", label: "저작권 침해" },
    { value: "misinformation", label: "허위정보" },
    { value: "other", label: "기타" },
  ];

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      <select
        id={id}
        name={name}
        value={value || ""}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`select-field ${error ? "input-error" : ""} ${
          disabled ? "input-disabled" : ""
        }`}
      >
        <option value="">신고 항목을 선택하세요</option>
        {reportCategories.map((category) => (
          <option key={category.value} value={category.value}>
            {category.label}
          </option>
        ))}
      </select>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

/* =========================================================
 * 호환 alias (다른 파일에서 다른 이름으로 import해도 깨지지 않게)
 * ======================================================= */
export { LoginIdInput as EmailInput };
export { LoginPasswordInput as PasswordInput };
export const ConfirmPasswordInput = PasswordConfirmInput;
export const LoginEmailInput = LoginIdInput;
export const SignupPasswordConfirmInput = PasswordConfirmInput;
// 과거에 'SignupUserNameInput', 'SignupNicknameInput', 'SignupBirthdayInput' 등을 썼을 수 있어 매핑 제공
export const SignupUserNameInput = NameInput;
export const SignupNicknameInput = NicknameInput;
export const SignupBirthdayInput = (props: Omit<BaseInputProps, "type">) => (
  <Input {...props} type="date" autoComplete="bday" />
);
