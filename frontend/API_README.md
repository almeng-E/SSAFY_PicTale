# API 연동 가이드 (Frontend)

프론트엔드에서 백엔드 API를 호출하는 표준 구조와 확장 규칙을 정리합니다. 새 API를 추가할 때 이 가이드를 따르세요. (중복/파편화 방지)

---

## 1) API 관련 디렉토리/파일 구조만 요약

- src/config/
  - api.ts
    - API_BASE_URL: 기본 API 베이스 경로 (개발: `/api/v1`, 운영: .env로 설정)
    - endpoints: 엔드포인트 경로 상수 모음 (예: words)
    - buildUrl(path): 베이스+경로 결합 유틸
- src/services/
  - http.ts
    - http<T>(path, { method, query, body, headers, signal }): 공통 fetch 래퍼
    - 자동 헤더: `Content-Type: application/json`
    - Authorization Bearer 토큰 자동 주입 (getAuthToken() 존재 시)
    - HttpError: 상태코드/응답 보유 에러 클래스
  - auth.ts
    - setAuthToken(token), getAuthToken(), clearAuthToken(): 로컬 스토리지 토큰 관리
  - words.service.ts
    - DTO 타입(WordDto 등) 정의
    - mapWordDtoToUI(): 백엔드 → 프런트 WordData 매핑
    - WordsService.getAll(), getByGroupId(wordGroupId)
- src/hooks/
  - useWords.ts
    - 비동기 데이터 훅 (loading, error, data, refetch)
    - 내부에서 WordsService 호출 + UI 유틸 적용 (applyUIProps)
- src/types/
  - api.ts: 공통 응답 별칭 등 (필요 시 확장)
  - words.ts: 프런트에서 사용하는 통합 WordData 타입
- src/data/
  - utils.ts: UI 계산(emoji/backgroundColor) 유틸 (applyUIProps 등)
- vite.config.ts
  - 개발용 프록시: `/api/v1` → `http://13.124.10.155:8081`
- .env(.example)
  - VITE_API_BASE_URL 설정 (개발은 `/api/v1` 권장)

---

## 2) 호출 흐름(표준)

- 컴포넌트(페이지)
  - ↓ (직접 API 호출 금지)
- 훅 (useX)
  - ↓
- 서비스 (domain.service.ts)
  - ↓
- http(fetch)
  - ↓
- Vite 프록시 (개발 시)
  - ↓
- 백엔드 API

- 응답(JSON)
  - → 서비스에서 DTO→UI 타입 매핑
  - → 훅에서 UI 유틸 적용
  - → 컴포넌트 렌더

---

## 3) 현재 구현된 엔드포인트와 흐름 (예: words)

- 엔드포인트
  - GET /words: 전체 단어 목록
  - GET /words?wordGroupId={1|2|3|4}: 카테고리별 단어 목록
- 관련 파일
  - src/config/api.ts
    - `endpoints.words = "/words"`
  - src/services/words.service.ts
    - WordDto, WordGroupDto 타입
    - mapWordDtoToUI(dto) → { wordId, wordText, imgUrl, emoji:"", backgroundColor:"" }
    - WordsService.getAll(), WordsService.getByGroupId(wordGroupId)
  - src/hooks/useWords.ts
    - useWords({ wordGroupId }): 내부에서 WordsService 호출 → applyUIProps로 UI 필드 채움
  - 페이지 적용 예
    - DrawCharacterPage: useWords({ wordGroupId: 1 })
    - DrawEmotionPage: useWords({ wordGroupId: 2 })
    - DrawObjectPage: useWords({ wordGroupId: 3 })
    - DrawActionPage: useWords({ wordGroupId: 4 })

---

## 4) 개발 환경 (CORS/프록시)

- 개발 시 Vite 프록시를 사용해 CORS 회피
  - vite.config.ts → server.proxy: `/api/v1` → `http://13.124.10.155:8081`
  - API_BASE_URL 기본값은 `/api/v1` (프록시 경로)
- 운영/테스트 서버에서 CORS가 열려 있다면 .env에 실제 URL 설정 가능
  - 예) VITE_API_BASE_URL=https://api.your-domain.com/api/v1

---

## 5) 인증 토큰 사용 규칙 (Bearer)

- 저장/주입 위치: src/services/auth.ts
  - setAuthToken(token): 로그인 성공 시 호출
  - getAuthToken(): http.ts가 자동으로 Authorization 헤더 추가
  - clearAuthToken(): 로그아웃 시 호출
- 재정의: 특정 요청에서 헤더를 직접 넘기면 해당 값이 우선됨
  - 예) http(path, { headers: { Authorization: 'Bearer ...' } })

---

## 6) 새 엔드포인트 추가 방법 (확장 가이드)

1. 엔드포인트 상수 등록

- 파일: src/config/api.ts
- 내용: `endpoints` 객체에 키를 추가 (예: `stories: "/stories"`)

2. 서비스 파일 생성 (도메인 단위로 1파일 권장)

- 위치: src/services/<domain>.service.ts
- 포함 내용
  - 백엔드 응답 DTO 타입 정의 (예: StoryDto)
  - UI에서 사용할 타입으로 변환하는 매퍼 (예: mapStoryDtoToUI)
  - 서비스 메소드: 목록/상세/생성/수정/삭제 등
    - GET: `http<Dto[]>(endpoints.stories, { method: 'GET', query: {...} })`
    - POST: `http<Dto>(endpoints.stories, { method: 'POST', body: payload })`
    - PUT/PATCH/DELETE 유사

3. 훅 작성 (선택이지만 권장)

- 위치: src/hooks/use<Domain>.ts
- 책임
  - 로딩/에러/데이터 상태 관리
  - 의존하는 서비스 메소드 호출
  - 필요 시 UI 유틸 적용 (applyUIProps 등)
  - refetch 제공

4. 컴포넌트/페이지에서 훅 사용

- 데이터 소비는 컴포넌트에서만, API 호출은 훅/서비스로 캡슐화
- 로딩/에러 처리 공통 UX 유지

5. 타입/유틸 정리

- 공통 타입은 src/types/ 하위에 배치 (예: types/story.ts)
- UI 계산/매핑 유틸은 src/data/utils.ts 또는 도메인 유틸로 구분

---

## 7) 네이밍/위치 규칙 (중복 방지)

- 엔드포인트 상수: src/config/api.ts 의 `endpoints`
- HTTP 공통 유틸: src/services/http.ts (여기에만 작성)
- 인증 토큰 관리: src/services/auth.ts (여기에만 작성)
- 도메인 서비스: src/services/<domain>.service.ts (한 도메인=한 파일)
- 데이터 훅: src/hooks/use<Domain>.ts (서비스를 감싸는 전용 훅)
- 타입: src/types/ (도메인별 타입 파일 구분)
- 컴포넌트/페이지: API 호출 금지 (훅/서비스 경유)

---

## 8) 에러 처리/예외

- http.ts
  - 응답이 !ok일 때 HttpError(status, data) throw
  - 호출부(useX 훅)에서 try/catch 처리 → error 메시지 상태화
- 네트워크/JSON 파싱 실패 등은 `unknown`으로 잡아 `e instanceof Error ? e.message : '알 수 없는 에러'` 패턴 사용

---

## 9) 예시 스니펫(요약)

- GET with query
  - `http<Dto[]>(endpoints.words, { method: 'GET', query: { wordGroupId: 3 } })`
- POST with body
  - `http<Dto>(endpoints.words, { method: 'POST', body: payload })`
- 훅에서 사용
  - `const { data, loading, error, refetch } = useWords({ wordGroupId: 1 })`
- 토큰 설정 (로그인 성공 직후)
  - `setAuthToken(accessToken)` → 이후 요청에 Authorization 자동 첨부

---

## 10) 체크리스트 (새 API 추가 시)

- [ ] endpoints에 경로 추가 (config/api.ts)
- [ ] 서비스 파일 생성 및 DTO/매퍼/메소드 구현 (services)
- [ ] 훅 작성 (hooks) 및 로딩/에러/리패치 제공
- [ ] 타입 추가/정리 (types)
- [ ] 컴포넌트에서 훅으로 데이터 연결 (pages/components)
- [ ] 필요 시 UI 유틸 적용 (data/utils.ts)
- [ ] 로컬에서 프록시(CORS) 확인, 운영 .env 점검

---

## 11) 트러블슈팅 메모

- CORS 에러: 개발에선 프록시(`/api/v1`) 사용, 운영에선 서버 CORS 또는 API_BASE_URL 조정
- 401/403: 토큰 만료/미설정 → setAuthToken, 토큰 갱신 로직 필요
- 상대 이미지 경로: 필요 시 mapXDtoToUI에서 API_BASE_URL prefix 처리
- 타입 오류: DTO ↔ UI 타입 정의 불일치 확인, 타입 전용 import 유지
