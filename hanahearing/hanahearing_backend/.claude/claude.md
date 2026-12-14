# 백엔드 모듈 개발 규칙 (Backend)

> 이 파일은 `~/.claude/rules/project-rules-sync.md`에 의해 자동 동기화됩니다.
> 자세한 내용은 `.claude/rules/BACKEND_CHECKLIST.md` 참고.

## 📋 필수 체크리스트

PR 제출 전 확인사항:

- [ ] 계층 분리: Controller → Service → Mapper
- [ ] REST API 설계: 명사 기반 URL + 적절한 HTTP 메서드
- [ ] Request/Response: `DefaultRes` 형식 + `@Valid` 검증
- [ ] 보안: `@AuthenticationPrincipal User` + `@PreAuthorize` + BCrypt
- [ ] DB: Mapper에 `@Mapper` + 필요 컬럼만 명시 + 논리 삭제
- [ ] 트랜잭션: `@Transactional(readOnly=true)` (조회) + `@Transactional` (변경)
- [ ] 예외: `CommonException` 계층 사용
- [ ] 테스트: 모든 테스트 통과

## 🚀 신규 도메인 추가

```
[domain]/
├── controller/[Domain]Controller.java
├── service/[Domain]Service.java
├── mapper/[Domain]Mapper.java
├── mapper/[Domain]Mapper.xml
└── dto/
    ├── request/
    └── response/
```

## 📚 주요 가이드

| 문서 | 용도 |
|------|------|
| `BACKEND_CHECKLIST.md` | 필수 15항목 체크리스트 |
| `QUICK_REFERENCE.md` | 신규 도메인 코드 템플릿 |
| `CHECKLIST_ADVANCED.md` | 심화 품질 항목 |
| `03-api-design.md` | REST API 설계 |
| `07-security-auth.md` | JWT/권한 검증 |
| `12-pagination.md` | 페이지네이션 패턴 |

---

**마지막 동기화**: 2025-12-19
