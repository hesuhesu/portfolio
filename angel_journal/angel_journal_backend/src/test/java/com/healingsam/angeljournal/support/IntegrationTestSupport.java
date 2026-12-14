package com.healingsam.angeljournal.support;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.healingsam.angeljournal.user.auth.dto.req.SignInReq;
import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.Collections;
import java.util.List;
import java.util.function.Predicate;
import java.util.stream.Collectors;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 통합 테스트를 위한 기본 클래스
 * 모든 통합 테스트는 이 클래스를 상속받아 사용
 *
 * <pre>
 * 제공 기능:
 * - 실제 로그인 API 호출을 통한 JWT 토큰 자동 생성
 * - MockMvc 자동 설정
 * - 트랜잭션 자동 롤백
 *
 * ✅ 실제 로그인 API를 호출하므로:
 * - 100% 실제 환경과 동일한 토큰 사용
 * - AuthService 로직 그대로 반영
 * - DB에서 실제 데이터 조회
 * </pre>
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public abstract class IntegrationTestSupport {

    @Autowired
    protected MockMvc mockMvc;

    @Autowired
    protected ObjectMapper objectMapper;

    /**
     * 테스트용 관리자 계정 ID
     */
    @Value("${test.accounts.admin.id:}")
    private String adminId;

    /**
     * 테스트용 관리자 계정 비밀번호
     */
    @Value("${test.accounts.admin.password:}")
    private String adminPassword;

    /**
     * 테스트용 일반 사용자 계정 ID
     */
    @Value("${test.accounts.user.id:}")
    private String userId;

    /**
     * 테스트용 일반 사용자 계정 비밀번호
     */
    @Value("${test.accounts.user.password:}")
    private String userPassword;

    /**
     * 테스트용 오너 계정 ID
     */
    @Value("${test.accounts.owner.id:}")
    private String ownerId;

    /**
     * 테스트용 오너 계정 비밀번호
     */
    @Value("${test.accounts.owner.password:}")
    private String ownerPassword;

    /**
     * 테스트용 Access Token (관리자 권한)
     */
    protected String adminAccessToken;

    /**
     * 테스트용 Access Token (일반 사용자 권한)
     */
    protected String userAccessToken;

    /**
     * 테스트용 Access Token (오너 권한)
     */
    protected String ownerAccessToken;

    /**
     * 테스트용 Refresh Token (관리자)
     */
    protected String adminRefreshToken;

    /**
     * 테스트용 Refresh Token (일반 사용자)
     */
    protected String userRefreshToken;

    /**
     * 테스트용 Refresh Token (오너)
     */
    protected String ownerRefreshToken;

    /**
     * 관리자 로그인 응답 (학교 목록 포함)
     */
    protected SignInRes adminSignInRes;

    /**
     * 일반 사용자 로그인 응답 (학교 목록 포함)
     */
    protected SignInRes userSignInRes;

    /**
     * 오너 로그인 응답 (학교 목록 포함)
     */
    protected SignInRes ownerSignInRes;

    /**
     * 각 테스트 실행 전 실제 로그인 API를 호출하여 JWT 토큰 획득
     */
    @BeforeEach
    void setUpIntegrationTest() throws Exception {
        // 관리자 로그인
        if (adminId != null && !adminId.isEmpty() && adminPassword != null && !adminPassword.isEmpty()) {
            adminSignInRes = performLogin(adminId, adminPassword);
            adminAccessToken = adminSignInRes.getAccessToken();
            adminRefreshToken = adminSignInRes.getRefreshToken();
        }

        // 일반 사용자 로그인
        if (userId != null && !userId.isEmpty() && userPassword != null && !userPassword.isEmpty()) {
            userSignInRes = performLogin(userId, userPassword);
            userAccessToken = userSignInRes.getAccessToken();
            userRefreshToken = userSignInRes.getRefreshToken();
        }

        // 오너 로그인
        if (ownerId != null && !ownerId.isEmpty() && ownerPassword != null && !ownerPassword.isEmpty()) {
            ownerSignInRes = performLogin(ownerId, ownerPassword);
            ownerAccessToken = ownerSignInRes.getAccessToken();
            ownerRefreshToken = ownerSignInRes.getRefreshToken();
        }
    }

    /**
     * 실제 로그인 API 호출
     *
     * @param id 로그인 ID
     * @param password 비밀번호
     * @return SignInRes 로그인 응답 (토큰 포함)
     */
    private SignInRes performLogin(String id, String password) throws Exception {
        SignInReq loginRequest = SignInReq.builder()
                .id(id)
                .password(password)
                .build();

        MvcResult result = mockMvc.perform(post("/api/auth/sign-in")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isOk())
                .andReturn();

        String responseBody = result.getResponse().getContentAsString();

        // DefaultRes.ApiResponse<SignInRes> 파싱
        var responseNode = objectMapper.readTree(responseBody);
        String resultJson = responseNode.get("result").toString();

        return objectMapper.readValue(resultJson, SignInRes.class);
    }

    /**
     * Authorization 헤더 값 생성
     *
     * @param token JWT 토큰
     * @return "Bearer {token}" 형식의 헤더 값
     */
    protected String bearerToken(String token) {
        return "Bearer " + token;
    }

    /**
     * JSON 직렬화 헬퍼 메서드
     *
     * @param object 직렬화할 객체
     * @return JSON 문자열
     */
    protected String toJson(Object object) throws Exception {
        return objectMapper.writeValueAsString(object);
    }

    // ============================================================
    // Admin 사용자 학교 정보 조회 헬퍼 메서드
    // ============================================================

    /**
     * Admin 사용자의 Member OID 조회
     *
     * @return Admin의 Member OID, 없으면 null
     */
    protected Integer getAdminMemberOid() {
        return adminSignInRes != null ? adminSignInRes.getOid() : null;
    }

    /**
     * Admin 사용자의 소속 학교 목록 조회
     * DB의 member_school 테이블에서 조회한 결과
     * (승인된 학교만 포함, approved_yn != 'D')
     *
     * @return Admin의 소속 학교 목록, 없으면 빈 리스트
     */
    protected List<SchoolInfoRes> getAdminSchoolList() {
        if (adminSignInRes == null || adminSignInRes.getSchoolList() == null) {
            return Collections.emptyList();
        }
        return adminSignInRes.getSchoolList();
    }

    /**
     * Admin 사용자의 소속 학교 OID 목록 조회
     * 모든 소속 학교의 OID를 리스트로 반환
     *
     * @return Admin의 소속 학교 OID 목록
     * @see #getAdminSchoolList()
     *
     * 사용 예시:
     * <pre>
     * List{@code <Integer>} schoolOids = getAdminSchoolOids();
     * for (Integer schoolOid : schoolOids) {
     *     mockMvc.perform(get("/api/admin/room/search")
     *         .param("schoolOid", schoolOid.toString())
     *         ...
     * }
     * </pre>
     */
    protected List<Integer> getAdminSchoolOids() {
        return getAdminSchoolList().stream()
                .map(SchoolInfoRes::getOid)
                .collect(Collectors.toList());
    }

    /**
     * Admin 사용자의 첫 번째 소속 학교 OID 조회
     *
     * @return 첫 번째 학교 OID, 없으면 null
     */
    protected Integer getAdminFirstSchoolOid() {
        return getAdminSchoolList().stream()
                .findFirst()
                .map(SchoolInfoRes::getOid)
                .orElse(null);
    }

    /**
     * Admin 사용자의 소속 학교 중 조건에 맞는 학교 OID 조회 (첫 번째)
     *
     * @param condition 학교 필터링 조건
     * @return 조건에 맞는 첫 번째 학교 OID, 없으면 null
     *
     * 사용 예시:
     * <pre>
     * // 관리자 권한이 있는 학교 찾기
     * Integer managedSchool = getAdminSchoolOid(school -> "Y".equals(school.getAdminYn()));
     *
     * // 특정 학교 타입 찾기
     * Integer elementarySchool = getAdminSchoolOid(school -> "E".equals(school.getType()));
     * </pre>
     */
    protected Integer getAdminSchoolOid(Predicate<SchoolInfoRes> condition) {
        return getAdminSchoolList().stream()
                .filter(condition)
                .map(SchoolInfoRes::getOid)
                .findFirst()
                .orElse(null);
    }

    /**
     * Admin 사용자가 관리자 권한을 가진 소속 학교 OID 조회
     *
     * @return 관리자 권한이 있는 첫 번째 학교 OID, 없으면 null
     *
     * 사용 예시:
     * <pre>
     * Integer managedSchool = getAdminManagedSchoolOid();
     * if (managedSchool != null) {
     *     // 관리자 권한이 있는 학교로 테스트
     * }
     * </pre>
     */
    protected Integer getAdminManagedSchoolOid() {
        return getAdminSchoolOid(school -> "Y".equals(school.getAdminYn()));
    }
}
