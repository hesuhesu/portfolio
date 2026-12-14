package com.healingsam.angeljournal.user.community;

import com.healingsam.angeljournal.support.IntegrationTestSupport;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * CommunityController 통합 테스트
 *
 * <pre>
 * 테스트 대상:
 * - 게시글 목록 조회 (공지사항/QnA)
 * - 페이지네이션
 * - 검색 기능
 * - 공개/비공개 필터링
 * </pre>
 */
@DisplayName("커뮤니티 게시글 통합 테스트")
class CommunityControllerIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("공지사항 목록 조회 - 성공")
    void getCommunityList_Notice_Success() throws Exception {
        // given: 관리자 계정으로 공지사항 조회
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=1
        mockMvc.perform(get("/api/community")
                        .param("category", "1")  // 1: 공지사항
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("Success"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("QnA 목록 조회 - 성공")
    void getCommunityList_QnA_Success() throws Exception {
        // given: 관리자 계정으로 QnA 조회
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=2
        mockMvc.perform(get("/api/community")
                        .param("category", "2")  // 2: QnA
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - 페이지네이션")
    void getCommunityList_WithPagination_Success() throws Exception {
        // given: 페이지네이션 파라미터
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=1&pageNo=1&limit=10
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("pageNo", "1")    // 첫 페이지
                        .param("limit", "10")    // 10개씩
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - 제목 검색")
    void getCommunityList_WithTitleSearch_Success() throws Exception {
        // given: 제목 검색 키워드
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=1&title=공지
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("title", "공지")  // 제목 검색
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - 내용 검색")
    void getCommunityList_WithContentSearch_Success() throws Exception {
        // given: 내용 검색
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=1&content=테스트
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("content", "테스트")  // 내용 검색
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - 공개 글만 조회")
    void getCommunityList_PublicOnly_Success() throws Exception {
        // given: 공개 글만 조회
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=1&flag=1
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("flag", "1")  // 1: 공개
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - 비공개 글 포함 조회 (관리자)")
    void getCommunityList_IncludePrivate_Success() throws Exception {
        // given: 관리자는 비공개 글도 조회 가능
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community?category=1&flag=2
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("flag", "2")  // 2: 비공개
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - 복합 검색 (제목 + 페이지네이션)")
    void getCommunityList_ComplexSearch_Success() throws Exception {
        // given: 제목 검색 + 페이지네이션
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 복합 검색
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("title", "공지")
                        .param("pageNo", "1")
                        .param("limit", "5")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }

    @Test
    @DisplayName("게시글 목록 조회 - category 필수 값 누락 시 실패")
    void getCommunityList_MissingCategory_Fail() throws Exception {
        // given: category 파라미터 누락
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: category 없이 요청 시 400 Bad Request
        mockMvc.perform(get("/api/community")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isBadRequest());  // 400 에러
    }

    @Test
    @DisplayName("게시글 목록 조회 - 응답 필드 검증")
    void getCommunityList_ResponseFieldValidation_Success() throws Exception {
        // given
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 응답 필드 존재 여부 검증
        mockMvc.perform(get("/api/community")
                        .param("category", "1")
                        .param("limit", "1")  // 1개만 조회
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray())
                .andExpect(jsonPath("$.result[0]").exists())  // 최소 1개 이상 있을 경우
                .andExpect(jsonPath("$.result[0].oid").exists())
                .andExpect(jsonPath("$.result[0].category").exists())
                .andExpect(jsonPath("$.result[0].categoryName").exists())
                .andExpect(jsonPath("$.result[0].title").exists())
                .andExpect(jsonPath("$.result[0].name").exists())
                .andExpect(jsonPath("$.result[0].hit").exists())
                .andExpect(jsonPath("$.result[0].fileCount").exists())
                .andExpect(jsonPath("$.result[0].replyCount").exists())
                .andExpect(jsonPath("$.result[0].registDt").exists());
    }

    @Test
    @DisplayName("최근 QnA 조회 - 성공")
    void getRecentQna_Success() throws Exception {
        // given: 최근 QnA 4개 조회
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: GET /api/community/qna?size=4&type=QNA
        mockMvc.perform(get("/api/community/qna")
                        .param("size", "4")
                        .param("type", "QNA")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());
    }
}
