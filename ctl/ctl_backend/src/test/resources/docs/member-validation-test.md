# 회원 필드 유효성 검사 테스트

회원 관련 입력값 검증 규칙과 `MemberValidationTest` 테스트 케이스를 정리한 문서입니다.

## 관련 소스

| 구분 | 경로 |
|------|------|
| 테스트 클래스 | `src/test/java/com/ctl/common/validation/MemberValidationTest.java` |
| Validator | `src/main/java/com/ctl/common/validation/` |
| 적용 DTO | `MemberCreateReq`, `MemberUpdateReq`, `LoginReq`(아이디만) |

## 검증 규칙 요약

| 필드 | 어노테이션 | 규칙 |
|------|-----------|------|
| 아이디 | `@MemberLoginId` | 5~20자, 영문 소문자만 **또는** 영문 소문자+숫자 조합 |
| 비밀번호 | `@MemberPassword` | 8~16자, 대문자/소문자/숫자/특수문자 중 **2가지 이상** |
| 이름 | `@MemberName` | UTF-8 **150byte 이내**, 한글/영문/숫자만 |
| 이메일 | `@MemberEmail` | UTF-8 **128byte 이내**, `계정@도메인` 형식 |
| 연락처 | `@MemberPhone` | **20자 이내**, `OOO-OOOO-OOOO` 형식 (예: `010-1234-5678`) |

### API별 적용 현황

| API | 적용 필드 |
|-----|-----------|
| 사용자 추가 (`POST /api/member`) | 이름, 아이디, 이메일, 연락처 |
| 사용자 수정 (`PUT /api/member`) | 이름, 아이디, 이메일, 연락처 |
| 로그인 (`POST /api/auth/login`) | 아이디 (`@NotBlank`만, 비밀번호 형식 검증 없음) |
| 비밀번호 변경 (예정) | `@MemberPassword` 적용 예정 |

> 커스텀 validator는 `null`/빈 문자열일 때 `true`를 반환합니다. 필수 여부는 `@NotBlank`, `@NotNull`이 별도로 처리합니다.

---

## 테스트 구조

`MemberValidationTest`는 JUnit 5 `@Nested` 클래스로 필드별 테스트를 분리합니다.

```
MemberValidationTest
├── LoginIdValidation        (@MemberLoginId)
├── PasswordValidation       (@MemberPassword)
├── NameValidation           (@MemberName)
├── EmailValidation          (@MemberEmail)
├── PhoneValidation          (@MemberPhone)
└── DtoValidation            (Jakarta Validation 연동)
```

### 테스트 방식

1. **Validator 단위 테스트**  
   각 `*Validator` 클래스를 직접 호출해 통과/실패 케이스를 검증합니다.

2. **DTO 연동 테스트**  
   Jakarta `Validator`로 어노테이션이 실제 DTO에 붙었을 때 동작하는지 확인합니다.

---

## 테스트 케이스 상세

### 1. 아이디 (`@MemberLoginId`)

| 구분 | 입력 예시 |
|------|-----------|
| 통과 | `abcde`, `hong12`, `user01`, `abcdefghijklmnopqrst` |
| 실패 | `abcd` (4자), `12345` (숫자만), `ABCDE` (대문자), `hong-12` (특수문자), `한글아이디`, `abcdefghijklmnopqrstu` (21자) |

### 2. 비밀번호 (`@MemberPassword`)

| 구분 | 입력 예시 |
|------|-----------|
| 통과 | `Password1`, `abcDEF12`, `pass123!`, `Aa123456` |
| 실패 | `1234` (짧음/조합 부족), `abcdefgh` (한 종류), `ABCDEFGH` (한 종류), `12345678` (한 종류), `Aa1` (짧음), `Aa123456789012345` (17자) |

### 3. 이름 (`@MemberName`)

| 구분 | 입력 예시 |
|------|-----------|
| 통과 | `홍길동`, `Hong`, `User123`, `홍길동123` |
| 실패 | `홍 길동` (공백), `user@name` (특수문자), `이름!`, `가` x 151 (150byte 초과) |

### 4. 이메일 (`@MemberEmail`)

| 구분 | 입력 예시 |
|------|-----------|
| 통과 | `user@example.com`, `hong@test.co.kr` |
| 실패 | `invalid`, `user@`, `@domain.com`, `user@domain`, 128byte 초과 문자열 |

### 5. 연락처 (`@MemberPhone`)

| 구분 | 입력 예시 |
|------|-----------|
| 통과 | `010-1234-5678`, `011-1234-5678` |
| 실패 | `01012345678` (하이픈 없음), `010-123-456` (자릿수 불일치), `02-1234-5678`, `010-12345-678` |

### 6. DTO 연동

| 테스트 | 설명 |
|--------|------|
| `memberCreateReq_valid` | 유효한 값이면 violation 없음 |
| `memberCreateReq_invalidLoginId` | 아이디 `AB` → `loginId` 필드 violation |
| `memberCreateReq_invalidEmail` | 잘못된 이메일 → 이메일 관련 메시지 |
| `memberCreateReq_invalidPhone` | `01012345678` → 연락처 관련 메시지 |
| `passwordDto_invalid` | `1234` → `@MemberPassword` violation |

---

## 실행 방법

### IntelliJ

1. `MemberValidationTest.java` 열기
2. 클래스 또는 개별 테스트 우클릭 → **Run**

### Maven

```bash
mvn test -Dtest=MemberValidationTest
```

### 특징

- H2 DB나 Spring Context **불필요** (순수 validator 단위 테스트)
- 실행 속도가 빠름

---

## 향후 추가 가능한 테스트

- [ ] `MemberUpdateReq` DTO 연동 테스트
- [ ] `MemberManagementController` API 통합 테스트 (`@WebMvcTest` / `@SpringBootTest` + H2)
- [ ] 비밀번호 변경 API 추가 시 `@MemberPassword` API 테스트
- [ ] `GlobalExceptionHandler` validation 응답 형식 테스트

---

## H2 테스트 데이터 (참고)

사용자 관리 API 통합 테스트 시 사용할 수 있는 리소스:

| 파일 | 설명 |
|------|------|
| `src/test/resources/schema-h2.sql` | H2 스키마 |
| `src/test/resources/data-h2.sql` | 사용자 관리 테스트 데이터 |

테스트 계정 비밀번호: `1234`  
BCrypt 해시: `$2a$10$QaO/cDlb1ddZ389jZuhl/ul00Urf2EAzna9SdXe5Dt3pMI0e0K.Zm`
