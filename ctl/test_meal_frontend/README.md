# test_meal_frontend

`test_meal_frontend` 밀키트로 생성된 프론트엔드 프로젝트입니다.

## 시작

```bash
cd test_meal_frontend
npm install
# .env.dev · .env.prod 값 설정 후
npm run dev
```

## 다음 단계

1. `.env.dev` / `.env.prod` 환경 변수 설정
2. `npm run api:gen` — OpenAPI 기반 apis/hooks/interfaces 생성
3. `npm run page:gen` — pages 하위 빈 폴더 레이어 생성
4. `RouterConfig.tsx` PrivateLayout children에 라우트 추가

## 매뉴얼

- `src/manual/` — 공통 UI·패턴
- `src/scripts/README.md` — npm scripts
- `npm run scripts:manual` → `src/scripts/scripts-manual.html`
