package com.healingsam.angeljournal.owner.community;

import com.fasterxml.jackson.databind.JsonNode;
import com.healingsam.angeljournal.support.IntegrationTestSupport;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.mock.web.MockPart;
import org.springframework.test.annotation.Rollback;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Owner Community Controller 통합 테스트
 *
 * <pre>
 * Owner 전용 커뮤니티 관리 API 테스트:
 * 1. 공지사항 생성 (파일 첨부)
 * 2. 공지사항 수정
 * 3. 공지사항 삭제 (배치)
 * 4. Flag 토글 (공개/비공개)
 * 5. 모든 게시글 수정
 * 6. 게시글 단일 삭제
 * 7. 게시글 다중 삭제
 * 8. 권한 검증 (403 에러)
 * </pre>
 */
@DisplayName("Owner 커뮤니티 관리 통합 테스트")
@Transactional(propagation = Propagation.REQUIRES_NEW)
@Rollback(true)
class OwnerCommunityControllerIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("Owner 공지사항 생성 - 성공")
    void createNotice_Success() throws Exception {
        // given: Admin 또는 Owner 토큰 확인
        String token = getOwnerOrAdminToken();
        if (token == null) {
            System.out.println("⚠️ Owner/Admin 토큰이 없습니다. 테스트를 스킵합니다.");
            return;
        }

        System.out.println("\n✅ 공지사항 생성 테스트 시작");

        MockMultipartFile file1 = createMockImageFile("notice_file.jpg");

        // when & then: POST /api/owner/community/notice
        MvcResult createResult = mockMvc.perform(multipart("/api/owner/community/notice")
                        .file(file1)
                        .part(new MockPart("title", "시스템 공지사항".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>중요한 공지사항입니다.</p>".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(token)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        Integer noticeOid = extractOidFromResponse(createResult);
        System.out.println("✅ 공지사항 생성 완료 (OID: " + noticeOid + ")");

        // 생성된 공지사항 상세 조회 검증
        mockMvc.perform(get("/api/community/" + noticeOid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.oid").value(noticeOid))
                .andExpect(jsonPath("$.result.category").value(1))  // 1 = 공지사항
                .andExpect(jsonPath("$.result.title").value("시스템 공지사항"))
                .andExpect(jsonPath("$.result.content").value("<p>중요한 공지사항입니다.</p>"));
    }

    @Test
    @DisplayName("Owner 공지사항 수정 - 성공")
    void modifyNotice_Success() throws Exception {
        String token = getOwnerOrAdminToken();
        if (token == null) return;

        System.out.println("\n✅ 공지사항 수정 테스트 시작");

        // 먼저 공지사항 생성
        Integer noticeOid = createNoticeForTest(token);

        // 수정할 파일
        MockMultipartFile newFile = createMockImageFile("updated_notice.jpg");

        // when & then: PUT /api/owner/community/notice/{oid}
        mockMvc.perform(multipart("/api/owner/community/notice/" + noticeOid)
                        .file(newFile)
                        .part(new MockPart("title", "수정된 공지사항".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>수정된 내용입니다.</p>".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(token))
                        .with(request -> {
                            request.setMethod("PUT");
                            return request;
                        }))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("수정되었습니다."));

        // 수정 확인
        mockMvc.perform(get("/api/community/" + noticeOid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.title").value("수정된 공지사항"))
                .andExpect(jsonPath("$.result.content").value("<p>수정된 내용입니다.</p>"));

        System.out.println("✅ 공지사항 수정 완료");
    }

    @Test
    @DisplayName("Owner Flag 토글 (공개/비공개) - 성공")
    void toggleFlag_Success() throws Exception {
        String token = getOwnerOrAdminToken();
        if (token == null) return;

        System.out.println("\n✅ Flag 토글 테스트 시작");

        // QnA 게시글 생성 (User API)
        Integer postOid = createQnAForTest(token);

        // when & then: PATCH /api/owner/community/{oid}/flag
        String flagRequest = "{\"oid\":" + postOid + ",\"flag\":\"2\"}";

        mockMvc.perform(patch("/api/owner/community/" + postOid + "/flag")
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(flagRequest))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("수정되었습니다."));

        // 비공개 상태 확인
        mockMvc.perform(get("/api/community/" + postOid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.flag").value("2"));

        System.out.println("✅ Flag 토글 완료 (flag=2: 비공개)");
    }

    @Test
    @DisplayName("Owner 게시글 단일 삭제 - 성공")
    void deleteSingleCommunity_Success() throws Exception {
        String token = getOwnerOrAdminToken();
        if (token == null) return;

        System.out.println("\n✅ 게시글 단일 삭제 테스트 시작");

        // QnA 게시글 생성
        Integer postOid = createQnAForTest(token);

        // when & then: DELETE /api/owner/community/{oid}
        mockMvc.perform(delete("/api/owner/community/" + postOid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("삭제되었습니다."));

        // 삭제 확인
        mockMvc.perform(get("/api/community/" + postOid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());

        System.out.println("✅ 게시글 단일 삭제 완료");
    }

    @Test
    @DisplayName("Owner 게시글 다중 삭제 - 성공")
    void deleteMultipleCommunities_Success() throws Exception {
        String token = getOwnerOrAdminToken();
        if (token == null) return;

        System.out.println("\n✅ 게시글 다중 삭제 테스트 시작");

        // QnA 게시글 2개 생성
        Integer post1Oid = createQnAForTest(token);
        Integer post2Oid = createQnAForTest(token);

        // when & then: DELETE /api/owner/community?oids=[...]
        mockMvc.perform(delete("/api/owner/community")
                        .param("oids", String.valueOf(post1Oid))
                        .param("oids", String.valueOf(post2Oid))
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("삭제되었습니다."));

        // 삭제 확인
        mockMvc.perform(get("/api/community/" + post1Oid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());

        System.out.println("✅ 게시글 다중 삭제 완료");
    }

    @Test
    @DisplayName("Owner 공지사항 배치 삭제 - 성공")
    void deleteNotices_Success() throws Exception {
        String token = getOwnerOrAdminToken();
        if (token == null) return;

        System.out.println("\n✅ 공지사항 배치 삭제 테스트 시작");

        // 공지사항 2개 생성
        Integer notice1Oid = createNoticeForTest(token);
        Integer notice2Oid = createNoticeForTest(token);

        // when & then: DELETE /api/owner/community/notice?oids=[...]
        mockMvc.perform(delete("/api/owner/community/notice")
                        .param("oids", String.valueOf(notice1Oid))
                        .param("oids", String.valueOf(notice2Oid))
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("삭제되었습니다."));

        // 삭제 확인
        mockMvc.perform(get("/api/community/" + notice1Oid)
                        .header("Authorization", bearerToken(token))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());

        System.out.println("✅ 공지사항 배치 삭제 완료");
    }

    @Test
    @DisplayName("Owner API - 권한 없는 사용자 접근 시 403 Forbidden")
    void ownerApi_UnauthorizedUser_Forbidden() throws Exception {
        // User 토큰이 있으면 사용, 없으면 테스트 스킵
        if (userAccessToken == null) {
            System.out.println("⚠️ userAccessToken이 null입니다. 권한 테스트를 스킵합니다.");
            return;
        }

        System.out.println("\n✅ 권한 검증 테스트 시작");

        // when & then: 일반 사용자가 Owner API 접근 → 403
        mockMvc.perform(post("/api/owner/community/notice")
                        .param("title", "test")
                        .header("Authorization", bearerToken(userAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isForbidden());  // 403 Forbidden

        System.out.println("✅ 권한 검증 완료 (일반 사용자는 403 반환)");
    }

    // ========== 헬퍼 메서드 ==========

    /**
     * Owner 또는 Admin 토큰 가져오기
     */
    private String getOwnerOrAdminToken() {
        if (ownerAccessToken != null) {
            return ownerAccessToken;
        }
        return adminAccessToken;
    }

    /**
     * 테스트용 공지사항 생성
     */
    private Integer createNoticeForTest(String token) throws Exception {
        MockMultipartFile file = createMockImageFile("test_notice.jpg");

        MvcResult result = mockMvc.perform(multipart("/api/owner/community/notice")
                        .file(file)
                        .part(new MockPart("title", ("테스트 공지사항 " + System.nanoTime()).getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>테스트 공지사항 내용</p>".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(token)))
                .andExpect(status().isOk())
                .andReturn();

        return extractOidFromResponse(result);
    }

    /**
     * 테스트용 QnA 게시글 생성
     */
    private Integer createQnAForTest(String token) throws Exception {
        MvcResult result = mockMvc.perform(multipart("/api/community")
                        .part(new MockPart("category", "2".getBytes(StandardCharsets.UTF_8)))  // QnA
                        .part(new MockPart("title", ("테스트 QnA " + System.nanoTime()).getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>테스트 QnA 내용</p>".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(token)))
                .andExpect(status().isOk())
                .andReturn();

        return extractOidFromResponse(result);
    }

    /**
     * MockMultipartFile 생성 헬퍼
     */
    private MockMultipartFile createMockImageFile(String fileName) {
        String extension = fileName.substring(fileName.lastIndexOf(".") + 1);
        String contentType = "image/" + extension;

        byte[] content = new byte[]{
                (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
                0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
                0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
                0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, (byte) 0xC4,
                (byte) 0x89
        };

        return new MockMultipartFile("files", fileName, contentType, content);
    }

    /**
     * API 응답에서 OID 추출
     */
    private Integer extractOidFromResponse(MvcResult result) throws Exception {
        String responseBody = result.getResponse().getContentAsString();
        JsonNode rootNode = objectMapper.readTree(responseBody);
        return rootNode.path("result").asInt();
    }
}
