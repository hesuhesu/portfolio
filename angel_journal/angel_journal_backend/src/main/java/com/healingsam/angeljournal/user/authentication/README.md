# 인증(Authentication) 모듈

## 📋 모듈 개요

인증 모듈은 HanaHearing 시스템의 사용자 인증 및 인가를 담당합니다. JWT(JSON Web Token) 기반의 토큰 인증 방식을 사용하며, Spring Security 6와 통합되어 있습니다.

## 🏗 모듈 구조

```
authentication/
├── controller/
│   └── LoginController.java      # 로그인/로그아웃 API
├── dto/
│   ├── LoginRequest.java        # 로그인 요청 DTO
│   ├── LoginResponse.java       # 로그인 응답 DTO
│   └── LoginResultRes.java      # 로그인 결과 상세 DTO
├── security/
│   ├── SecurityConfig.java              # Spring Security 설정
│   ├── TokenProvider.java               # JWT 토큰 생성/검증
│   ├── JwtAuthenticationFilter.java     # JWT 인증 필터
│   ├── AuthenticationEntryPoint.java    # 인증 실패 처리
│   └── UserGrantedAuthority.java        # 사용자 권한 정보
└── service/
    └── AuthenticationService.java       # 인증 비즈니스 로직
```

## 🔐 인증 아키텍처

### JWT 토큰 구조
- **알고리즘**: RS256 (RSA + SHA-256)
- **Access Token**: 5분 유효
- **Refresh Token**: 24시간 유효 (HttpOnly 쿠키)

### 토큰 페이로드
```json
{
  "iss": "firebase-adminsdk-enpk5@hanasys-352012.iam.gserviceaccount.com",
  "aud": "hanasys-352012",
  "auth_time": 1234567890,
  "sub": "userId",
  "iat": 1234567890,
  "exp": 1234567890,
  "firebase": {
    "sign_in_provider": "custom",
    "identities": {
      "userId": "123",
      "loginId": "user@example.com",
      "name": "사용자명",
      "email": "user@example.com",
      "mobilePhone": "010-1234-5678",
      "role": "2",
      "status": "A"
    }
  }
}
```

## 🔑 주요 클래스 설명

### TokenProvider
JWT 토큰 생성 및 검증을 담당하는 핵심 클래스

```java
// 토큰 생성
public String generateToken(User user, long expirationMillis)

// 토큰 검증
public Jws<Claims> validateToken(String token)

// 인증 객체 생성
public Authentication getAuthentication(String token)
```

### SecurityConfig
Spring Security 설정 클래스

주요 설정:
- Stateless 세션 관리
- CORS 설정
- JWT 필터 적용
- 공개 엔드포인트 설정

### JwtAuthenticationFilter
모든 요청에 대해 JWT 토큰을 검증하는 필터

처리 흐름:
1. Authorization 헤더에서 Bearer 토큰 추출
2. 토큰 유효성 검증
3. SecurityContext에 인증 정보 설정

## 🚦 인증 플로우

### 로그인 프로세스
```mermaid
sequenceDiagram
    participant Client
    participant LoginController
    participant AuthService
    participant TokenProvider
    participant UserMapper
    
    Client->>LoginController: POST /api/auth/login
    LoginController->>AuthService: login(request)
    AuthService->>UserMapper: findByLoginId()
    UserMapper-->>AuthService: User
    AuthService->>AuthService: 비밀번호 검증
    AuthService->>AuthService: 상태 확인 (A)
    AuthService->>TokenProvider: generateToken()
    TokenProvider-->>AuthService: tokens
    AuthService-->>LoginController: LoginResponse
    LoginController-->>Client: Access Token + Refresh Cookie
```

### 토큰 갱신 프로세스
```mermaid
sequenceDiagram
    participant Client
    participant LoginController
    participant AuthService
    participant TokenProvider
    
    Client->>LoginController: POST /api/auth/refresh
    LoginController->>AuthService: refreshToken(cookie)
    AuthService->>TokenProvider: validateToken()
    TokenProvider-->>AuthService: claims
    AuthService->>TokenProvider: generateToken()
    TokenProvider-->>AuthService: new tokens
    AuthService-->>LoginController: LoginResponse
    LoginController-->>Client: New Tokens
```

## 👥 사용자 역할 및 권한

### 역할 구분
| 역할 | 코드 | 설명 |
|------|------|------|
| HQ | "1" | 본사 관리자 |
| STORE | "2" | 가맹점주 |
| EMPLOYEE | "3" | 직원 |

### 사용자 상태
| 상태 | 코드 | 설명 |
|------|------|------|
| PENDING | "P" | 승인 대기 |
| APPROVED | "A" | 승인됨 (활성) |
| REJECTED | "R" | 거절됨 |

## 🔌 API 엔드포인트

### 로그인
```http
POST /api/auth/login
Content-Type: application/json

{
  "loginId": "user@example.com",
  "password": "password123"
}
```

응답:
```json
{
  "code": 200,
  "message": "성공",
  "data": {
    "userId": 123,
    "loginId": "user@example.com",
    "name": "사용자명",
    "role": "2",
    "status": "A",
    "franchiseId": 1,
    "franchiseName": "강남점",
    "accessToken": "eyJhbGciOiJSUzI1NiJ9..."
  }
}
```

### 토큰 갱신
```http
POST /api/auth/refresh
Cookie: refreshToken=eyJhbGciOiJSUzI1NiJ9...
```

### 로그아웃
```http
POST /api/auth/logout
Authorization: Bearer {accessToken}
```

## ⚙️ 설정

### application.yml 설정
```yaml
jwt:
  base-key: "your-secret-key"
  base-private-key: "RSA-private-key"
  base-public-key: "RSA-public-key"
```

## 🔒 보안 고려사항

### 현재 구현된 보안 기능
- RSA 암호화 JWT
- HttpOnly 쿠키를 통한 Refresh Token 보호
- BCrypt 비밀번호 해싱
- CORS 설정
- 토큰 만료 시간 설정

### 개선 필요 사항
1. **API 엔드포인트 보호**: 현재 `/api/**`가 모두 공개되어 있음
2. **역할 기반 접근 제어**: Spring Security의 권한 기능 미사용
3. **토큰 폐기 메커니즘**: 로그아웃 시 토큰 무효화 기능 없음
4. **Rate Limiting**: 무차별 대입 공격 방어 없음
5. **감사 로깅**: 로그인/로그아웃 이벤트 로깅 부재

## 🔗 연관 모듈

- **User 모듈**: 사용자 정보 관리
- **Franchise 모듈**: 가맹점별 접근 권한
- **모든 비즈니스 모듈**: API 접근 시 인증 필요

## 💡 사용 예시

### 인증이 필요한 컨트롤러
```java
@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
public class CustomerController {
    
    @GetMapping
    public DefaultRes<List<Customer>> getCustomers(
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        // userDetails에서 사용자 정보 추출
        String userId = userDetails.getUsername();
        // 비즈니스 로직...
    }
}
```

### 역할 확인 (현재 수동 방식)
```java
@Service
public class SomeService {
    
    public void adminOnlyOperation(String userRole) {
        if (!"1".equals(userRole)) {
            throw new UserAuthorizationException("관리자만 접근 가능합니다");
        }
        // 관리자 전용 로직...
    }
}
```

## 🐛 트러블슈팅

### 일반적인 문제
1. **401 Unauthorized**: 토큰 만료 또는 잘못된 토큰
2. **403 Forbidden**: 권한 부족
3. **쿠키 미전송**: SameSite 정책 확인 필요

### 디버깅 팁
- 토큰 디코딩: [jwt.io](https://jwt.io)
- 로그 확인: `com.healingsam.authentication` 패키지 로그 레벨 조정