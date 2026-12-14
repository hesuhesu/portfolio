# 통합 테스트 가이드

## 📋 개요

AngelJournal 프로젝트의 통합 테스트를 위한 기반 구조 및 사용 가이드입니다.

**✅ 실제 로그인 API를 호출하여 토큰 생성**
- 100% 실제 환경과 동일한 JWT 토큰 사용
- AuthService 로직 그대로 반영
- DB에서 실제 데이터 조회

---

## 🚀 빠른 시작

### 1. 테스트 계정 설정

`src/test/resources/application-test.yml`에 테스트 계정 정보를 설정합니다:

```yaml
test:
  accounts:
    admin:
      id: "your_admin_id"       # 관리자 계정 ID
      password: "your_password"  # 관리자 계정 비밀번호
    user:
      id: "your_user_id"        # 일반 사용자 계정 ID
      password: "your_password"  # 일반 사용자 계정 비밀번호
    owner:
      id: "your_owner_id"       # 오너 계정 ID
      password: "your_password"  # 오너 계정 비밀번호
```

**⚠️ 주의:**
- 테스트 계정은 **실제 DB에 존재해야** 합니다
- 비밀번호는 평문으로 입력 (로그인 API에서 검증)
- 계정이 설정되지 않으면 해당 토큰은 `null`입니다

---

### 2. 기본 사용법

모든 통합 테스트는 `IntegrationTestSupport`를 상속받아 작성합니다:

```java
@DisplayName("내 API 테스트")
class MyApiIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("관리자로 API 호출")
    void testAdminApi() throws Exception {
        mockMvc.perform(get("/api/my-endpoint")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }
}
```

---

### 3. 자동 제공되는 JWT 토큰

IntegrationTestSupport를 상속받으면 **@BeforeEach에서 자동으로 로그인 API를 호출**하여 다음 토큰들이 준비됩니다:

| 변수명 | 권한 | 설명 |
|--------|------|------|
| `adminAccessToken` | ROLE_ADMIN | 관리자 권한 Access Token (1시간) |
| `userAccessToken` | ROLE_USER | 일반 사용자 권한 Access Token (1시간) |
| `ownerAccessToken` | ROLE_OWNER | 오너 권한 Access Token (1시간) |
| `adminRefreshToken` | - | 관리자 Refresh Token (7일) |
| `userRefreshToken` | - | 일반 사용자 Refresh Token (7일) |
| `ownerRefreshToken` | - | 오너 Refresh Token (7일) |

**사용 예시:**
```java
// 관리자로 API 호출
mockMvc.perform(get("/api/admin/users")
        .header("Authorization", bearerToken(adminAccessToken)))
        .andExpect(status().isOk());

// 일반 사용자로 API 호출
mockMvc.perform(get("/api/user/profile")
        .header("Authorization", bearerToken(userAccessToken)))
        .andExpect(status().isOk());

// Refresh Token 사용
mockMvc.perform(post("/api/auth/reissue")
        .header("refresh-token", adminRefreshToken))
        .andExpect(status().isOk());
```

---

## 📚 고급 사용법

### 1. 토큰 null 체크

계정 정보가 설정되지 않은 경우 토큰이 `null`일 수 있습니다:

```java
@Test
void testApiWithNullCheck() throws Exception {
    // 토큰이 null인 경우 테스트 스킵
    if (adminAccessToken == null) {
        System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
        return;
    }

    mockMvc.perform(get("/api/admin/users")
            .header("Authorization", bearerToken(adminAccessToken)))
            .andExpect(status().isOk());
}
```

### 2. POST 요청 테스트

```java
@Test
void testPostRequest() throws Exception {
    MyRequestDto request = MyRequestDto.builder()
            .name("테스트")
            .value("test")
            .build();

    String requestBody = toJson(request);  // 헬퍼 메서드 사용

    mockMvc.perform(post("/api/my-endpoint")
            .header("Authorization", bearerToken(adminAccessToken))
            .contentType(MediaType.APPLICATION_JSON)
            .content(requestBody))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.code").value("0000"));
}
```

### 3. 응답 검증

```java
@Test
void testResponseValidation() throws Exception {
    mockMvc.perform(get("/api/my-endpoint")
            .header("Authorization", bearerToken(adminAccessToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.code").value("0000"))
            .andExpect(jsonPath("$.message").value("Success"))
            .andExpect(jsonPath("$.result").exists())
            .andExpect(jsonPath("$.result.name").value("테스트"));
}
```

---

## 🛠️ 제공 유틸리티

### IntegrationTestSupport

**자동 제공 필드:**
- `mockMvc`: MockMvc 인스턴스
- `objectMapper`: Jackson ObjectMapper
- `adminAccessToken`, `userAccessToken`, `ownerAccessToken`: 권한별 Access Token
- `adminRefreshToken`, `userRefreshToken`, `ownerRefreshToken`: 권한별 Refresh Token

**헬퍼 메서드:**
- `bearerToken(String token)`: Authorization 헤더 값 생성 ("Bearer {token}")
- `toJson(Object object)`: 객체를 JSON 문자열로 변환

---

## ⚙️ 설정

### application-test.yml

테스트 환경 설정 파일입니다. 주요 설정:

**테스트 계정:**
```yaml
test:
  accounts:
    admin:
      id: "your_admin_id"
      password: "your_password"
```

**데이터베이스:**
```yaml
multi:
  tenants:
    ilg:  # 천사일지 메인 DB
      url: jdbc:mariadb://localhost:3306/ilg1004
      username: test_user
      password: test_password
    bang:  # 천사방 연동 DB
      url: jdbc:mariadb://localhost:3306/nhealingsam
      username: test_user
      password: test_password
```

**기타:**
- Profile: `test`
- JWT: 운영과 동일한 키 사용
- Logging: DEBUG 레벨
- Swagger: 비활성화

---

## 🎯 테스트 작성 가이드

### 1. 네이밍 컨벤션

```java
@DisplayName("기능 설명")
class FeatureIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("테스트 케이스 설명")
    void testCaseName() {
        // given: 준비
        // when: 실행
        // then: 검증
    }
}
```

### 2. Given-When-Then 패턴

```java
@Test
@DisplayName("회원 조회 테스트")
void testGetMember() throws Exception {
    // given: 테스트 데이터 준비
    Integer memberOid = 1;

    // when: API 호출
    MvcResult result = mockMvc.perform(get("/api/member/" + memberOid)
            .header("Authorization", bearerToken(adminAccessToken))
            .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andReturn();

    // then: 결과 검증
    String response = result.getResponse().getContentAsString();
    // 추가 검증...
}
```

### 3. 트랜잭션 롤백

`@Transactional` 어노테이션이 자동으로 적용되어 각 테스트 후 자동 롤백됩니다.

```java
@Test
@Rollback(false)  // 롤백하지 않으려면
void testNoRollback() {
    // ...
}
```

---

## 📝 예제

실제 사용 예제는 `ExampleIntegrationTest.java`를 참고하세요:

```java
@DisplayName("통합 테스트 예제")
class ExampleIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("JWT 토큰으로 API 요청 테스트")
    void testApiWithToken() throws Exception {
        mockMvc.perform(get("/api/test/auth")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk());
    }
}
```

---

## 🔍 디버깅

### 1. 요청/응답 출력

```java
mockMvc.perform(...)
        .andDo(print())  // 요청/응답 콘솔 출력
        .andExpect(...);
```

### 2. 로그 레벨 조정

`application-test.yml`에서 로그 레벨 변경:

```yaml
logging:
  level:
    com.healingsam.angeljournal: DEBUG
    org.springframework.security: TRACE
```

### 3. 토큰 확인

```java
@Test
void testTokenInfo() {
    System.out.println("adminAccessToken: " + adminAccessToken);
    System.out.println("userAccessToken: " + userAccessToken);
}
```

---

## ❓ FAQ

**Q: 토큰이 null로 나옵니다.**
A: `application-test.yml`에 테스트 계정 정보를 설정했는지 확인하세요. 계정은 실제 DB에 존재해야 합니다.

**Q: 로그인 API가 실패합니다.**
A: DB 연결 정보와 계정 ID/비밀번호가 올바른지 확인하세요.

**Q: 실제 DB를 사용하나요?**
A: 네, `application-test.yml`에 설정된 DB를 사용합니다. 테스트용 DB를 별도로 구성하는 것을 권장합니다.

**Q: 테스트 간 데이터가 공유되나요?**
A: `@Transactional`이 적용되어 각 테스트 후 자동 롤백되므로 데이터는 격리됩니다.

---

## 🆚 기존 방식과의 차이점

### ❌ 기존 방식 (Mock 데이터)
```java
// TestFixtures로 가짜 Member 생성
Member member = TestFixtures.createAdminMember();
G5Member g5Member = TestFixtures.createG5Member();
SignInRes signInRes = TestFixtures.createSignInRes();

// TokenProvider로 직접 토큰 생성
String token = tokenProvider.generateToken(member, g5Member, signInRes, 3600L);
```

**문제점:**
- 실제 로그인 로직과 다름
- SignInRes를 수동으로 만들어야 함
- AuthService 버그가 반영되지 않음

### ✅ 현재 방식 (실제 로그인 API)
```java
// application-test.yml에 계정 정보만 설정
// @BeforeEach에서 자동으로 /api/auth/sign-in 호출
// 실제 로그인을 통해 토큰 받아옴

String token = adminAccessToken;  // 끝!
```

**장점:**
- 100% 실제 환경과 동일
- AuthService 로직 그대로 반영
- 간단하고 유지보수 쉬움

---

## 📚 참고 문서

- [Spring Boot Testing](https://docs.spring.io/spring-boot/docs/current/reference/html/features.html#features.testing)
- [MockMvc Documentation](https://docs.spring.io/spring-framework/docs/current/reference/html/testing.html#spring-mvc-test-framework)
- [JUnit 5 User Guide](https://junit.org/junit5/docs/current/user-guide/)
