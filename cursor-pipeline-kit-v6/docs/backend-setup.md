## Lombok
기존 프로젝트의 Lombok 사용 패턴을 따른다. 생성자 주입은 @RequiredArgsConstructor와 final 필드를 사용한다. 로그는 @Slf4j를 사용한다. @Data와 @Setter는 일괄 적용하지 않고 필요한 경우에만 사용한다. JPA Entity에는 @Data를 사용하지 않는다.
Gradle: compileOnly + annotationProcessor, 테스트에서 사용하면 testCompileOnly + testAnnotationProcessor. Maven: provided/optional 및 compiler annotation processor 설정. 기존 processor(MapStruct 등)를 보존. JDK/Boot와 호환되는 버전을 선택하고 wrapper로 compile/test 실행해 생성자/getter가 실제 생성되는지 확인.
## 패키지
기존 패키지 구조 우선. 신규 기본: <base>.<feature>.controller / service / dto / entity / repository 또는 mapper. 공유 설정은 <base>.config, 공통 관심사는 <base>.common. controller/service/dto/config를 한 패키지에 섞어 생성하지 않는다. service 철자 사용(serevice 금지). 역할별 파일을 분리하고 이동하면 package/import/component scan/MyBatis XML namespace/typeAliases/test 참조를 함께 갱신. 기존 클래스는 관련 변경 범위에서 정리하고 프로젝트 전체 무관한 이동은 피한다.
## Swagger / Springdoc
docs/backend-setup.md를 읽는다. 프로젝트 Boot/JDK/WebMVC/WebFlux/Security/빌드 멀티모듈 구성을 먼저 확인. 공식 호환표에 맞는 Springdoc 의존성과 OpenAPI config 추가. Boot3는 Springdoc2, Boot4는 Springdoc3 계열에서 호환 minor 확인. 구버전 Boot는 별도 호환 확인. WebMVC/WebFlux UI starter 선택. @Tag/@Operation/@Schema 및 필요한 응답/파라미터 설명. 실제 JWT를 쓰는 경우에만 bearer security scheme과 protected operation security requirement 설정. 공개 API에 전역 인증 요구를 잘못 적용하지 않음. 개발/테스트 문서 접근과 운영 공개 정책을 분리, 기존 SecurityFilterChain 보존. /v3/api-docs JSON의 실제 대상 operation/schema/security와 /swagger-ui/index.html 로딩 및 Try it out을 검증. 경로는 프로젝트 설정/context-path 반영. 미실행이면 NOT_RUN.

## 체크리스트 (실제 대상 프로젝트에서 수행)
- Boot/JDK/빌드/DB/ORM/WebMVC 또는 WebFlux 버전과 기존 패키지 기록
- Lombok 의존성/processor 확인 + Gradle/Maven wrapper compile/test
- 기능별 역할 패키지, 변경 package/import/mapper/scan 검증
- Springdoc 공식 호환표로 버전 선정, dependency/config/DTO/API 설명 구현
- Swagger UI 로딩, /v3/api-docs operation/DTO/schema/security 확인
- 인증 필요 API Try it out + 일반 API 권한 회귀 확인
- 실제 명령, HTTP 상태, 결과/증거 기록. 미실행은 PASS 금지

공식 근거: https://projectlombok.org/setup/gradle / https://projectlombok.org/setup/maven / https://springdoc.org/
