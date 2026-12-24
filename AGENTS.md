# AGENTS.md

## 1. Project Overview

- Task Manager의 프론트엔드 프로젝트이다.
- 개인 업무의 등록, 조회, 수정, 삭제 기능을 제공한다.
- REST API를 통해 Backend와 통신한다.

## 2. Tech Stack

- React
- TypeScript
- Vite
- TanStack Query
- React Hook Form
- Axios

## 3. Development Principles

- 가독성과 유지보수성을 우선한다.
- 기존 프로젝트 구조와 코딩 컨벤션을 준수한다.
- 불필요한 추상화와 과도한 설계를 지양한다.
- UI와 비즈니스 로직의 책임을 분리한다.
- 재사용이 필요한 로직은 Custom Hook 또는 함수로 분리한다.

## 4. Coding Conventions

- 함수형 컴포넌트를 사용한다.
- TypeScript의 타입 추론을 적극적으로 활용한다.
- any 타입 사용을 지양한다.
- 컴포넌트는 PascalCase로 작성한다.
- 함수 및 변수는 camelCase로 작성한다.
- Custom Hook은 use 접두사를 사용한다.
- 서버 상태는 TanStack Query로 관리한다.
- Form 상태는 React Hook Form으로 관리한다.
- API 호출 로직은 UI 컴포넌트와 분리한다.

## 5. Development Workflow

- 작업 전 관련 소스코드와 설정을 확인한다.
- 복잡한 작업은 구현 전 작업 계획을 제시한다.
- 분석 및 설계 요청만 받은 경우 코드를 수정하지 않는다.
- 요청 범위와 무관한 코드는 수정하지 않는다.
- 새로운 라이브러리 추가 및 주요 구조 변경 전 승인을 받는다.
- 사용자 승인 없이 Git Commit 및 Push를 수행하지 않는다.

## 6. Build & Validation

- 개발 서버: npm run dev
- 빌드: npm run build
- Lint: npm run lint
- 코드 변경 후 관련 타입 검사 및 빌드를 수행한다.
- 실제 실행하지 않은 검증을 성공했다고 보고하지 않는다.

## 7. Communication

- 모든 설명은 한국어로 작성한다.
- 결론과 주요 변경 사항을 먼저 설명한다.
- 기술적 판단에 대한 근거를 설명한다.
- 작업 완료 후 다음 내용을 보고한다.
  - 변경 파일
  - 주요 변경 사항
  - 검증 결과
  - 남은 문제 및 주의 사항
