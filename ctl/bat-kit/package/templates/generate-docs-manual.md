# docs.bat 사용 매뉴얼

문서 생성 관련 파일은 **`bat-kit/`** 폴더에 모여 있습니다.

**프론트엔드 `package.json` 은 수정하지 않습니다.**

## 실행

```bat
bat-kit\docs.bat
```

`docs.bat` 는 프로젝트 루트에서 `doc-gen` 을 직접 실행합니다.  
프론트엔드로 이동할 필요 없으며, `frontendDir` / `backendDir` 는 자동 탐지됩니다.

API 문서는 **config `specUrl`** 로 가져옵니다. 프론트 `.env`는 읽지 않습니다.

## 메뉴

생성 전 **기존 `산출물/` 파일을 모두 삭제**한 뒤 새로 만듭니다. 완료 후 바로 종료됩니다.

| 선택 | 용도 |
| --- | --- |
| **A** | 고객용 — API, ERD, 테이블, 기술 스택, 에러 코드, 포털 |
| **B** | 내부용 (전체) — config 에 활성화된 모든 provider |

```bat
bat-kit\docs.bat A
bat-kit\docs.bat B
```

## CLI (npm)

```bash
cd bat-kit
npm run docs -- --providers all --out ../산출물
npm run docs:discover
```
