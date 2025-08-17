## 1\. 데이터 흐름 분석

네, 이해하신 내용이 맞습니다! 전체 흐름을 상세하게 설명해드리겠습니다:

**📊 데이터 흐름:**

> Service Layer → Hook Layer → Context/Provider → Components

### 상세 흐름:

(words 예시)

1.  **Service Layer (`words.service.ts`)**

    - 백엔드 API와 직접 통신
    - DTO → UI 모델 변환 ([mapWordDtoToUI](vscode-file://vscode-app/c:/Users/SSAFY/AppData/Local/Programs/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-browser/workbench/workbench.html))
    - HTTP 요청/응답 처리

2.  **Hook Layer ([useWords.ts](vscode-file://vscode-app/c:/Users/SSAFY/AppData/Local/Programs/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-browser/workbench/workbench.html))**

    - Service를 호출하여 데이터 fetch
    - 상태 관리 (loading, error, data)
    - 캐싱 로직 구현
    - 사용자 이미지 확인 등 비즈니스 로직

3.  **Context/Provider Layer**

    - 전역 상태 관리
    - 여러 컴포넌트 간 데이터 공유
    - 선택 상태 관리 및 임시저장

4.  **Component Layer**

    - Context에서 데이터 consume
    - UI 렌더링

## 2\. Context vs Provider 차이

**Context ([SelectionContext.ts](vscode-file://vscode-app/c:/Users/SSAFY/AppData/Local/Programs/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-browser/workbench/workbench.html))**:

- React Context의 **타입 정의**
- 어떤 데이터와 메서드가 제공될지 명시하는 **인터페이스**
- [createContext()](vscode-file://vscode-app/c:/Users/SSAFY/AppData/Local/Programs/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-browser/workbench/workbench.html)로 생성

**Provider ([SelectionProvider.tsx](vscode-file://vscode-app/c:/Users/SSAFY/AppData/Local/Programs/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-browser/workbench/workbench.html))**:

- Context의 **실제 구현체**
- 상태 로직과 비즈니스 로직 포함
- Context.Provider로 하위 컴포넌트들에게 값 전달
- 실제 useState, useEffect 등이 포함된 **구현부**

## 3.엔드포인트 관리는 api.ts

**api.ts**는 엔드포인트 관리용 (중앙화된 URL 관리)
분리 이유: 설정과 비즈니스 로직 분리, 재사용성

🏗️ 아키텍처 구조:

```
Components
    ↓ (useContext)
Context/Provider
    ↓ (custom hooks)
useWords Hook
    ↓ (service calls)
WordsService
    ↓ (axios)
AxiosInstance → Backend API
```
