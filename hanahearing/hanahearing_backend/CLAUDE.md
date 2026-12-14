# Hanahearing Backend 개발 가이드

Spring Boot 기반 백엔드 애플리케이션 개발 지침입니다.

## 기술 스택

| 항목 | 버전 | 비고 |
|------|------|------|
| **Framework** | Spring Boot 3.4.4 | 정본 |
| **Language** | Java 21 | `java.version` 정본 |
| **Build Tool** | Maven 3.9.9 | `mvnw` 사용 권장 |
| **Database** | MariaDB, PostgreSQL | MyBatis 3.0.4 |
| **Security** | Spring Security 6.x + JWT | RSA-256 |
| **Documentation** | Springdoc OpenAPI 3.0 | Swagger UI |
| **Logging** | SLF4J + Logback + log4jdbc-log4j2 | |

### 주요 외부 API 연동
- Aligo SMS API
- KG 이니시스 결제 게이트웨이
- 신한은행 API
- Barobill 팩스/세금계산서

## 빌드 및 실행 명령어

```bash
cd hanahearing_backend

# 테스트 실행 (전체)
./mvnw test

# 특정 클래스 테스트
./mvnw test -Dtest=CustomerServiceTest

# 프로젝트 실행 (기본 profile: local)
./mvnw spring-boot:run

# 특정 프로파일로 실행
./mvnw spring-boot:run -Pdev      # 개발 환경
./mvnw spring-boot:run -Pprod     # 운영 환경
```

### Maven 직접 사용
```bash
mvn clean package           # 빌드
mvn test                    # 테스트
mvn test -Dtest=*IntegrationTest  # 통합 테스트만
```

### Profiles

| Profile | 설명 | 기본값 |
|---------|------|--------|
| local | 로컬 개발 | ✅ 자동 활성 |
| dev | 개발 서버 | ❌ |
| prod | 운영 서버 | ❌ |

## 데이터베이스 설정

### application.yml
```yaml
mybatis:
  mapper-locations: mapper/**/*.xml
  configuration:
    map-underscore-to-camel-case: true
```

### application-local.yml

연결 정보는 각자 로컬 `application-local.yml`(또는 환경 변수)에만 두고, **실 비밀번호·내부 호스트를 `CLAUDE.md`에 넣지 않는다.**

```yaml
spring:
  datasource:
    driver-class-name: net.sf.log4jdbc.sql.jdbcapi.DriverSpy
    url: jdbc:log4jdbc:postgresql://<host>:5432/hanahearing
    username: <local-db-user>
    password: <local-secret>

server:
  port: 9137
  servlet:
    context-path: /hanahearing/
```

### 마이그레이션 규칙
- MyBatis XML 기반 쿼리 관리
- `src/main/resources/mapper/{domain}/{Domain}Mapper.xml`
- 논리 삭제 (`status = 'D'`) 원칙

## 패키지 구조

### 표준 도메인 폴더 구조
```
src/main/java/com/hanahearing/[domain]/
├── controller/
│   └── [Domain]Controller.java
├── service/
│   └── [Domain]Service.java
├── mapper/
│   └── [Domain]Mapper.java
└── dto/
    ├── request/
    │   └── Create[Domain]Request.java
    └── response/
        └── [Domain]Response.java
```

### 계층별 책임

| 계층 | 책임 | 의존성 |
|------|------|--------|
| **Controller** | HTTP 요청/응답, 검증, Swagger 문서화 | Service 만 호출 |
| **Service** | 비즈니스 로직, 트랜잭션, 외부 API | Mapper, 다른 Service |
| **Mapper** | 데이터베이스 쿼리 (MyBatis) | 없음 |

### 공통 모듈
- `common/`: DefaultRes, Pagination, 유틸리티
- `config/`: SecurityConfig, SwaggerConfig, WebClientConfig
- `exception/`: CommonException 계층, ExceptionCode
- `domain/`: Entity 클래스 (91 개)

## Swagger API 문서

### 접속 방법
- **URL**: `http://localhost:9137/hanahearing/swagger-ui.html`
- **프로필**: `local`, `dev` 환경에서만 활성화
- **인증**: Bearer JWT 토큰 필요

### API 그룹
- 고객 관리 (`com.hanahearing.customer`)
- 상품 관리 (`com.hanahearing.product`)
- 재고 관리 (`com.hanahearing.inventory`)
- 가맹점 관리 (`com.hanahearing.franchise`)
- 로그인 (`com.hanahearing.authentication`)
- 의료보험 급여 (`com.hanahearing.insurance`)
- 판매 (`com.hanahearing.sale`)
- 반품 (`com.hanahearing.returns`)

### Swagger 문서화 예시
```java
@Tag(name = "고객 관리", description = "고객 CRUD API")
@RestController
@RequestMapping("/api/customer")
public class CustomerController {
    @GetMapping("/{customerId}")
    @Operation(summary = "고객 상세 조회")
    public ResponseEntity<DefaultRes> getCustomer(@PathVariable Long customerId) { }
}
```

## 개발 패턴

### 1. 네이밍 컨벤션

#### 클래스명
| 유형 | 패턴 | 예시 |
|------|------|------|
| Controller | `[Domain]Controller` | `CustomerController` |
| Service | `[Domain]Service` | `CustomerService` |
| Mapper | `[Domain]Mapper` | `CustomerMapper` |
| Entity | 단수형 명사 | `Customer`, `Sale` |
| DTO Request | `[Domain][Action]Request` | `CreateCustomerRequest` |
| DTO Response | `[Domain][Action]Response` | `CustomerDetailResponse` |

**중요**: `Req`/`Res` 접미사 **금지**, 항상 `Request`/`Response` 사용

#### 메서드명
| 동작 | 패턴 | 예시 |
|------|------|------|
| 조회 | `get[Resource]` / `get[Resource]List` | `getCustomer()`, `getCustomerList()` |
| 생성 | `create[Resource]` | `createCustomer()` |
| 수정 | `update[Resource]` | `updateCustomer()` |
| 삭제 | `delete[Resource]` | `deleteCustomer()` |

### 2. REST API URL 패턴

| HTTP 메서드 | 용도 | URL 패턴 | 예시 |
|------------|------|----------|------|
| GET | 목록 조회 | `/api/{domain}` | `GET /api/customer` |
| GET | 상세 조회 | `/api/{domain}/{id}` | `GET /api/customer/1` |
| POST | 생성 | `/api/{domain}` | `POST /api/customer` |
| POST | 수정 | `/api/{domain}/{id}` | `POST /api/customer/1` |
| DELETE | 삭제 | `/api/{domain}/{id}` | `DELETE /api/customer/1` |

**참고**: 수정은 레거시 호환성을 위해 `POST` 사용

### 3. 공통 응답 형식 (DefaultRes)

```java
return new ResponseEntity<>(
    DefaultRes.response(
        ResponseCode.SUCCESS.getCode(),  // "0000"
        ResponseCode.SUCCESS.getMessage(), // "Success"
        result
    ),
    HttpStatus.OK
);

// JSON 응답
{
  "code": "0000",
  "message": "Success",
  "result": { "customerId": 1, "customerName": "홍길동" }
}
```

### 4. 예외 처리

#### ExceptionCode 패턴

| 코드 범위 | 도메인 | 예시 |
|-----------|--------|------|
| E000001 ~ E000099 | 공통 | 인증, 권한, 입력 검증 |
| E01XXXXX ~ E019999 | 상품 | E010001 ~ E010010 |
| E02XXXXX ~ E029999 | 입고 | E020001 ~ E020006 |
| E03XXXXX ~ E039999 | 예치금 | E030001 ~ E030008 |
| E04XXXXX ~ E049999 | 주문 | E040001 ~ E040005 |
| E11XXXXX | 고객 | E110001 ~ E110011 |
| E94XXXXX | 외부 API | E940001 ~ E940002 |

#### 주요 예외 클래스
```java
throw new NoneDataException(ExceptionCode.E110011);     // 404
throw new DuplicateDataException(ExceptionCode.E110002); // 409
throw new InvalidFormException("형식이 잘못되었습니다."); // 400
throw new AuthorizationDeniedException("접근 권한 없습니다."); // 403
```

### 5. JWT 인증

#### 토큰 클레임 구조
```json
{
  "userId": "1",
  "loginId": "user@example.com",
  "role": "1",
  "franchiseIds": "1,2,3"
}
```

#### Controller 에서 사용자 정보 가져오기
```java
@GetMapping("/{customerId}")
@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
public ResponseEntity<DefaultRes> getCustomer(
    @PathVariable Long customerId,
    @AuthenticationPrincipal User user) {
    Long userId = user.getUserId();
    List<Long> franchiseIds = user.getFranchiseIds();
}
```

### 6. 페이지네이션 패턴

```java
// Request
@Data
public class CustomerListRequest {
    @Min(value = 0) private Integer pageNo = 0;
    @Min(value = 1) @Max(value = 100) private Integer limit = 20;
    public Integer getOffset() { return pageNo * limit; }
}

// Response
@Data
@Builder
public class CustomerListResponse {
    private List<CustomerData> content;
    private Long totalElements;
    private Integer totalPages;
}
```

### 7. Lombok 필수 어노테이션

```java
// Controller / Service
@RequiredArgsConstructor

// DTO / Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder

// Service (로깅)
@Slf4j
```

### 8. 트랜잭션

```java
@Transactional(readOnly = true)
public ResponseEntity<DefaultRes> getCustomer(Long customerId) { }

@Transactional
public ResponseEntity<DefaultRes> createCustomer(CreateCustomerRequest req) { }
```

## 테스트 실행

### 단위 테스트 (Service)
```java
@SpringBootTest
@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

    @Mock
    private CustomerMapper customerMapper;

    @InjectMocks
    private CustomerService customerService;

    @Test
    void should_ReturnCustomer_When_CustomerExists() {
        // given
        given(customerMapper.selectCustomer(1L)).willReturn(testCustomer);

        // when
        ResponseEntity<DefaultRes> response = customerService.getCustomer(1L);

        // then
        assertThat(response.getStatusCodeValue()).isEqualTo(200);
    }
}
```

### 통합 테스트 (MockMvc)
```java
@SpringBootTest(webEnvironment = RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
class CustomerAudiogramIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void getAudiogramDefault_Success() throws Exception {
        mockMvc.perform(get("/api/customer/{customerId}/audiogram/default", 1L)
                        .header("Authorization", createAuthHeader(accessToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));
    }
}
```

### 테스트 실행 명령어
```bash
./mvnw test                              # 전체 테스트
./mvnw test -Dtest=CustomerServiceTest   # 개별 테스트 클래스
./mvnw test -Dtest=*IntegrationTest      # 통합 테스트만
```

## 핵심 개발 원칙

1. **명확한 계층 분리**: Controller → Service → Mapper → Database
2. **일관된 네이밍**: `Request`/`Response`, `get`/`create`/`update`/`delete`
3. **통일된 응답 형식**: `DefaultRes` (code, message, result)
4. **중앙 집중식 예외 처리**: `CommonException` 계층 + `ExceptionCode`
5. **JWT 보안**: `@AuthenticationPrincipal` + `@PreAuthorize`

## 서비스여정 포커스 (gotcha)

- 체험·판매 대표는 **축별 독립** (`experienceId`/`saleId` 각각 null 허용). 판매 단독을 E000049로 막지 말 것.
- 복원(`ServiceJourneyFocusTransitionUseCase`): 체험단독=A(`experienceOnly` 6~12) · 체험+판매=AA(6=`experienceOnly`, 7~12=`bySale`) · **판매단독=`selectLatestJourneyHistoryByAnchors(sale, null)`로 6~12** (없으면 reset). 판매단독에 스텝6 무조건 reset/`bySale`만 쓰지 말 것.
- `CommonException(INVALID_AUTHORIZATION)` 기본 HTTP는 **400** (`httpStatus` 미설정 시). 통합테스트에서 403을 가정하지 말 것.
- Windows에서 `mvnw test`가 멈춘 듯하면 `.\mvnw.cmd -o test -Dtest=…` (오프라인)로 재시도. surefire 미캐시 시 `-o`는 실패하므로 온라인 `.\mvnw.cmd test -Dtest=…` 사용.

## 통화 이력 (gotcha)

- callManager는 BE를 호출하지 않음. FE가 폴링 후 `POST /api/call-history`.
- 고객 조회는 `customer_phone_number`(digits + 가맹). `call_history_customer_phone_number`는 매핑(미등록이면 `customer_phone_number_id` NULL).
- 다회선·다PC 동시 POST: 가맹 미매칭 INSERT가 먼저면 franchise/매핑 NULL 고착 가능 → `setCallHistory` enrich(`updateFranchiseIdIfNull` + 매핑 backfill). FE `franchiseId` UI 필터·lookup 폴백은 유지.
- 하단「미등록」= 응답 `phoneNumberInfo=[]`. 앱 로그에 조회 결과 전용 로그 없음(`Franchise not found for phone` warn만).

## 상세 체크리스트

상세 규칙은 다음 문서를 참조하세요:
- `.claude/rules/backend/CHECKLIST.md` — PR 제출 전 체크리스트
- `.claude/rules/backend/QUICK_REFERENCE.md` — 템플릿 & 자주 하는 실수
- `.claude/rules/backend/BACKEND_RULES.md` — 전체 개발 규칙 모음 (주제별 번호 문서 링크)
