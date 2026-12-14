package com.healingsam.angeljournal;

import com.healingsam.angeljournal.support.IntegrationTestSupport;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 통합 테스트 사용 예제
 *
 * <pre>
 * IntegrationTestSupport를 상속받아 사용
 * - 실제 로그인 API 호출을 통한 JWT 토큰 자동 생성
 * - MockMvc 자동 설정
 * - 트랜잭션 자동 롤백
 *
 * ✅ application-test.yml에 테스트 계정 정보 설정 필요:
 * test:
 *   accounts:
 *     admin:
 *       id: "your_admin_id"
 *       password: "your_password"
 * </pre>
 */
@DisplayName("통합 테스트 예제")
@Transactional(propagation = Propagation.REQUIRES_NEW)
class ExampleIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("JWT 토큰으로 API 요청 테스트 - 관리자")
    void testApiWithAdminToken() throws Exception {
        // given: 실제 로그인 API를 통해 받은 관리자 토큰
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. application-test.yml에 테스트 계정을 설정하세요.");
            return;
        }

        // when & then: API 호출
        mockMvc.perform(get("/api/test/auth")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("JWT 토큰으로 API 요청 테스트 - 일반 사용자")
    void testApiWithUserToken() throws Exception {
        // given: 실제 로그인 API를 통해 받은 일반 사용자 토큰
        if (userAccessToken == null) {
            System.out.println("⚠️ userAccessToken이 null입니다. application-test.yml에 테스트 계정을 설정하세요.");
            return;
        }

        // when & then: API 호출
        mockMvc.perform(get("/api/test/auth")
                        .header("Authorization", bearerToken(userAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("JWT 토큰으로 API 요청 테스트 - 오너")
    void testApiWithOwnerToken() throws Exception {
        // given: 실제 로그인 API를 통해 받은 오너 토큰
        if (ownerAccessToken == null) {
            System.out.println("⚠️ ownerAccessToken이 null입니다. application-test.yml에 테스트 계정을 설정하세요.");
            return;
        }

        // when & then: API 호출
        mockMvc.perform(get("/api/test/auth")
                        .header("Authorization", bearerToken(ownerAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("인증 없이 공개 API 호출")
    void testPublicApi() throws Exception {
        // when & then: 토큰 없이 공개 API 호출
        mockMvc.perform(get("/api/test/public")
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("JWT 토큰 값 확인")
    void testJwtTokens() {
        // given & when & then: JWT 토큰 확인
        System.out.println("=== JWT 토큰 정보 ===");
        System.out.println("adminAccessToken: " + (adminAccessToken != null ? "✅ 생성됨" : "❌ null"));
        System.out.println("userAccessToken: " + (userAccessToken != null ? "✅ 생성됨" : "❌ null"));
        System.out.println("ownerAccessToken: " + (ownerAccessToken != null ? "✅ 생성됨" : "❌ null"));
        System.out.println("adminRefreshToken: " + (adminRefreshToken != null ? "✅ 생성됨" : "❌ null"));

        if (adminAccessToken == null && userAccessToken == null && ownerAccessToken == null) {
            System.out.println("\n⚠️ 모든 토큰이 null입니다.");
            System.out.println("📝 application-test.yml에 테스트 계정 정보를 설정하세요:");
            System.out.println("""
                    test:
                      accounts:
                        admin:
                          id: "your_admin_id"
                          password: "your_password"
                        user:
                          id: "your_user_id"
                          password: "your_password"
                    """);
        }
    }
}
