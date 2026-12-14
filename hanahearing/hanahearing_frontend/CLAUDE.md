# hanahearing_frontend 개발 가이드

React 기반 프론트엔드 애플리케이션 개발 지침입니다.

## 기술 스택

| 패키지                | 버전    | 용도            |
| --------------------- | ------- | --------------- |
| react                 | ^19.0.0 | UI 프레임워크   |
| typescript            | ^4.9.5  | 타입 체크       |
| @tanstack/react-query | ^5.67.3 | 서버 상태 관리  |
| jotai                 | ^2.10.2 | 전역 상태 관리  |
| react-hook-form       | ^7.54.2 | 폼 상태 관리    |
| axios                 | ^1.8.3  | HTTP 클라이언트 |
| react-router-dom      | ^7.3.0  | 라우팅          |
| react-bootstrap       | ^2.10.9 | UI 컴포넌트     |
| bootstrap             | ^5.3.3  | 스타일링        |
| zod                   | ^3.24.2 | 스키마 검증     |
| env-cmd               | ^10.1.0 | 환경 변수 로드  |

## 빌드 및 실행 명령어

```bash
cd hanahearing_frontend

# 로컬 개발 (.env.local)
npm run start:local

# 개발 서버 (.env.dev)
npm run start:dev

# 개발 빌드
npm run build:dev

# 운영 빌드 (소스맵 비활성화)
npm run build:prod

# 테스트
npm test

# 코드 포매팅
npm run prettier          # 수정
npm run prettier:check    # 검사만
```

## 환경 변수

### .env 파일별 설정

**.env.local** (로컬)

```env
REACT_APP_SERVER_URL=https://anos.io
REACT_APP_FILE_SERVER_URL=https://anos.io/hanahearingFile
REACT_APP_URL_PATH=
REACT_APP_NOTICE_BLOCKED_FRANCHISE_IDS=20008977,20008958
REACT_APP_USE_COOKIE_REFRESH_TOKEN=true
```

**.env.dev** (개발 서버)

```env
REACT_APP_SERVER_URL=https://did.redcube.pw/hanahearing
REACT_APP_FILE_SERVER_URL=https://did.redcube.pw/hanahearing/hanahearingFile
REACT_APP_USE_COOKIE_REFRESH_TOKEN=false
```

**.env.prod** (운영)

```env
REACT_APP_SERVER_URL=http://localhost:9137/hanahearing
GENERATE_SOURCEMAP=false
```

사용 예시:

```typescript
const BASE_URL = process.env.REACT_APP_SERVER_URL;
```

## 폴더 구조

```
src/
├── api/                      # API 호출 함수
│   └── [domain]/             # 도메인별 API
│       └── index.ts          # getCustomerApi 등
│
├── page/                     # 페이지 컴포넌트
│   └── [domain]/
│       ├── [PageName].tsx    # 메인 페이지
│       ├── features/         # UI 분리 (Filter, List, Card)
│       ├── hooks/            # 페이지 전용 훅
│       └── interface/        # 타입 정의
│
├── common/                   # 공통 모듈
│   ├── component/           # 공통 컴포넌트 (modal, datepicker, table)
│   ├── hooks/               # 공통 훅 (useModal, useDownloadFile)
│   ├── state/               # Jotai atoms
│   ├── utils/               # 유틸리티 (axiosConfig)
│   └── types/               # 타입 정의
│
├── router/                   # 라우팅 설정
├── assets/                   # 정적 리소스
└── publishing/               # 퍼블리싱 컴포넌트
```

## 네이밍 규칙

### API 함수

- **패턴**: `[method][Resource][Action]Api`
- **예시**: `getCustomerApi`, `postCustomerCustomerIdApi`

### 커스텀 훅

- **패턴**: `use[HookName].tsx`
- **예시**: `useGetCustomerList.tsx`, `useModal.tsx`

### 컴포넌트

- **페이지**: `[PageName].tsx` (PascalCase) → `BillInsurance.tsx`
- **Feature**: `[Feature].tsx` → `Filter.tsx`, `List.tsx`

### Jotai 상태

- **패턴**: `[name]_atom` 또는 `[Name]Atom`
- **예시**: `isLoading_atom`, `franchiseIdAtom`

## 상태 관리 전략

1. **Jotai**: 전역 상태 (JWT, franchiseId, 로딩 상태)
2. **React Query**: 서버 데이터 (API 캐싱, 동기화)
3. **React Hook Form**: 폼 상태 (입력값, 검증)
4. **URL 쿼리 파라미터**: 검색 필터, 페이지네이션

## API 레이어 패턴

```typescript
// API 호출
export async function getCustomerApi(
  data: GetCustomerApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// React Query 훅
export const useGetCustomerList = (params: GetCustomerApiForm) => {
  return useQuery({
    queryKey: ['customerList', params],
    queryFn: async () => {
      const res = await getCustomerApi(params);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '조회 실패');
    },
    enabled: !!params.franchiseId,
  });
};
```

## 테스트 실행

```bash
npm test  # 전체 테스트
```

테스트 라이브러리:

- `@testing-library/react`: ^16.2.0
- `@testing-library/jest-dom`: ^6.6.3
- `@testing-library/user-event`: ^13.5.0

## 상세 개발 규칙

상세 규칙은 다음 문서를 참조하세요:

- `.claude/rules/frontend/` — Claude Code 규칙 세트 (`FRONTEND_RULES.md`, `QUICK_REFERENCE.md`, `CHECKLIST.md`, 번호 주제별 `.md`)
- `.cursor/rules/frontend/` — Cursor 규칙 (`core/`, 도메인별 폴더의 `.mdc`; 충돌 시 [`.cursor/rules/rules-index.mdc`](../.cursor/rules/rules-index.mdc) 우선)

## 서비스여정 대표설정 (gotcha)

- 고객 상세 `CardSale`/`CardExperience` 대표 버튼은 **축별 독립 토글**. 판매 대표에 「체험 먼저」 모달 게이트를 두지 말 것 (스텝 앵커 요구와 별개 — `.cursor/rules/frontend/customer/service-journey.mdc`).
