# 프론트엔드 모듈 개발 규칙 (Frontend)

> 이 파일은 `~/.claude/rules/project-rules-sync.md`에 의해 자동 동기화됩니다.
> 자세한 내용은 `.claude/rules/FRONTEND_CHECKLIST.md` 참고.

## 📋 필수 체크리스트

PR 제출 전 확인사항:

- [ ] 구조: 도메인별 폴더 분리 (`page/[domain]/`)
- [ ] 네이밍: 컴포넌트 PascalCase + 훅 `use*` 패턴
- [ ] 상태: Jotai (전역) + React Query (서버) + React Hook Form (폼)
- [ ] URL: `useDynamicSearchParams` 사용 (쿼리 파라미터 소스 오브 트루스)
- [ ] 페이지네이션: `page`/`limit` 포함 + limit 변경 시 `page: 1`로 초기화
- [ ] API: `api/` 폴더 분리 + 에러 처리
- [ ] 스타일: Bootstrap 클래스 활용 + 반응형
- [ ] 테스트: 모든 테스트 통과

## 🚀 신규 페이지 추가

```
page/[domain]/
├── [Domain].tsx               # 메인 컴포넌트
├── features/
│   ├── Filter.tsx
│   └── List.tsx
├── hooks/
│   └── useGet[Domain].ts
└── interface/
    └── index.ts
```

## 📚 주요 가이드

| 문서                     | 용도                              |
| ------------------------ | --------------------------------- |
| `FRONTEND_CHECKLIST.md`  | PR 체크리스트                     |
| `QUICK_REFERENCE.md`     | 신규 페이지 템플릿                |
| `FRONTEND_RULES.md`      | 개발 규칙 개요                    |
| `04-state-management.md` | Jotai/React Query/React Hook Form |
| `05-api-integration.md`  | API 호출 및 에러 처리             |
| `09-pagination.md`       | 페이지네이션 구현 (필독!)         |

---

**마지막 동기화**: 2025-12-19
