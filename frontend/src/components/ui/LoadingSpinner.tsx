import type { CSSProperties } from "react";

type Props = {
  size?: number;          // default 변형에서만 사용
  color?: string;         // default 변형에서만 사용
  full?: boolean;         // true면 전체 오버레이
  label?: string;         // 메인 문구
  inline?: boolean;       // 버튼/작은 영역
  progressText?: string;  // 보조 진행 문구
  variant?: "kids" | "default";   // 기본 kids
  /** ★ 추가: 카드 전체 스케일(1.0=기본). full 오버레이에서 1.25~1.4 추천 */
  scale?: number;
  /** ★ 추가: 별 안의 얼굴 노출 여부 (기본 false = 제거) */
  showFace?: boolean;
};

const overlayStyle: CSSProperties = {
  position: "fixed",
  inset: 0,
  display: "grid",
  placeItems: "center",
  background:
    "radial-gradient(40% 40% at 50% 35%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.2) 60%, rgba(255,255,255,0.05) 100%), linear-gradient(180deg, rgba(255,235,245,0.55) 0%, rgba(255,250,230,0.55) 100%)",
  backdropFilter: "blur(1.5px)",
  zIndex: 9999,
};

let kidsStyleInjected = false;
function ensureKidsStyles() {
  if (kidsStyleInjected || typeof document === "undefined") return;
  const css = `
  :root {
    --kids-main: #7bb8ff;
    --kids-accent: #ff9ac2;
    --kids-sun: #ffd66b;
    --kids-cloud: #fff7fb;
  }
  .kids-card {
    /* ★ 스케일을 CSS 변수로 받아서 애니메이션과 함께 적용 */
    --kids-scale: 1;
    display:flex; align-items:center; gap:18px;
    padding:20px 24px; border-radius:22px; background:var(--kids-cloud);
    box-shadow: 0 10px 34px rgba(150,90,150,.16), inset 0 1px 0 rgba(255,255,255,.85);
    animation: kids-float 2.8s ease-in-out infinite;
  }
  .kids-inline { background:transparent; box-shadow:none; padding:6px 10px; border-radius:14px; }

  .kids-star-wrap { position:relative; width:48px; height:48px; }
  .kids-inline .kids-star-wrap { width:26px; height:26px; }
  .kids-star { width:100%; height:100%; filter: drop-shadow(0 2px 0 rgba(0,0,0,.05)); animation: kids-spin 2.4s linear infinite; }
  .kids-face { position:absolute; left:50%; top:52%; transform:translate(-50%,-50%); font-size:14px; }
  .kids-inline .kids-face { font-size:10px; }

  .kids-text { display:flex; flex-direction:column; gap:2px; }
  .kids-label { font-weight:700; font-size:15px; color:#6b6b6b; letter-spacing:.02em; }
  .kids-inline .kids-label { font-size:12px; }
  .kids-tip { font-size:12px; color:#a07aa7; }
  .kids-inline .kids-tip { display:none; }
  .kids-dots { display:inline-flex; gap:4px; margin-left:6px; vertical-align:middle; }
  .kids-dot { width:6px; height:6px; border-radius:50%; background:var(--kids-accent); animation:kids-bounce 1s ease-in-out infinite; }
  .kids-dot:nth-child(2){ animation-delay:.15s; background:var(--kids-main); }
  .kids-dot:nth-child(3){ animation-delay:.30s; background:var(--kids-sun); }

  @keyframes kids-bounce { 0%,80%,100%{transform:translateY(0); opacity:.8;} 40%{transform:translateY(-6px); opacity:1;} }

  /* ★ 애니메이션 내에서도 scale 변수 적용 */
  @keyframes kids-float {
    0%,100%{ transform: translateY(0) scale(var(--kids-scale)); }
    50%    { transform: translateY(-6px) scale(var(--kids-scale)); }
  }
  @keyframes kids-spin { to { transform: rotate(360deg);} }
  `;
  const style = document.createElement("style");
  style.setAttribute("data-kids-loading", "1");
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);
  kidsStyleInjected = true;
}

export default function LoadingSpinner({
  size = 42,
  color = "#4B9EFF",
  full = false,
  label = "서버와 통신 중...",
  inline = false,
  progressText,
  variant = "kids",
  scale = 1.25,          // ★ full 상황에서 살짝 크게
  showFace = false,      // ★ 기본적으로 얼굴 제거
}: Props) {
  if (variant === "kids") ensureKidsStyles();

  const kids = (
    <div
      className={`kids-card ${inline ? "kids-inline" : ""}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
      /* ★ 인라인일 땐 스케일 고정, 오버레이에서는 scale 적용 */
      style={{ ["--kids-scale" as any]: String(inline ? 1 : scale) }}
    >
      <div className="kids-star-wrap" aria-hidden="true">
        <svg className="kids-star" viewBox="0 0 64 64">
          <defs>
            <linearGradient id="kids-g1" x1="0" x2="1">
              <stop offset="0" stopColor="#ffe6a8" />
              <stop offset="1" stopColor="#ffd66b" />
            </linearGradient>
          </defs>
          <path
            d="M31.5 3c1.2 0 2.3.8 2.7 2l4.4 13.7c.3.9 1.1 1.6 2 1.7l14.2 2c2.7.4 3.8 3.7 1.8 5.6L47 37.2c-.7.7-1 1.7-.9 2.6l2.4 14.1c.5 2.7-2.4 4.8-4.8 3.5L33 51.6c-.8-.5-1.9-.5-2.8 0L19.3 57.4c-2.4 1.3-5.3-.8-4.8-3.5l2.4-14.1c.2-.9-.1-1.9-.9-2.6L7.3 28.9C5.3 27 6.4 23.7 9 23.3l14.2-2c.9-.1 1.7-.8 2-1.7L29.6 5c.4-1.2 1.5-2 2.7-2z"
            fill="url(#kids-g1)"
          />
        </svg>
        {/* ★ 요청사항: 얼굴 제거 (원하면 showFace=true로 다시 보이게 가능) */}
        {showFace && <div className="kids-face">ʕ•ᴥ•ʔ</div>}
      </div>

      <div className="kids-text">
        <div className="kids-label">
          {label}
          <span className="kids-dots">
            <i className="kids-dot" /><i className="kids-dot" /><i className="kids-dot" />
          </span>
        </div>
        <div className="kids-tip">{progressText ?? "곧 멋진 장면이 나타나요!"}</div>
      </div>
    </div>
  );

  // (fallback: 기본 원형 로더)
  const fallback = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: size, height: size, borderRadius: "50%",
          border: `4px solid ${color}33`, borderTopColor: color,
          animation: "spin 900ms linear infinite",
        }}
      />
      <span style={{ color: full ? "#fff" : "#333", fontSize: 14 }}>{label}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  const content = variant === "kids" ? kids : fallback;
  if (full) return <div style={overlayStyle}>{content}</div>;
  return content;
}
