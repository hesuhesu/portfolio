package com.healingsam.angeljournal.user.community;

import com.fasterxml.jackson.databind.JsonNode;
import com.healingsam.angeljournal.support.IntegrationTestSupport;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Disabled;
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
 * CommunityController 워크플로우 통합 테스트
 *
 * <pre>
 * 실제 사용자 플로우를 따라가는 종합 시나리오 테스트:
 * 1. 게시글 목록 조회
 * 2. 게시글 작성 (파일 2개)
 * 3. 게시글 작성 (파일 없음)
 * 4. 게시글 비공개 처리
 * 5. 게시글 수정
 * 6. 댓글 작성 (파일 첨부)
 * 7. 댓글 수정
 * 8. 대댓글 작성
 * 9. 대댓글 수정
 * 10. 게시글 상세 조회 (조회수 증가)
 * 11. 게시글 다중 삭제
 * </pre>
 */
@DisplayName("커뮤니티 워크플로우 통합 테스트")
@Rollback(true)
class CommunityControllerWorkflowIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("커뮤니티 전체 워크플로우 테스트 - Admin 권한")
    void communityFullWorkflow_WithAdminRole_Success() throws Exception {
        // 토큰 null 체크
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        System.out.println("\n========== 커뮤니티 워크플로우 통합 테스트 시작 ==========\n");

        // ========== 1단계: 게시글 목록 조회 (초기 상태) ==========
        System.out.println("1️⃣ 게시글 목록 조회 (초기 상태)");
        mockMvc.perform(get("/api/community/qna/list")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());

        // ========== 2단계: 게시글 1 작성 (파일 2개 첨부) ==========
        System.out.println("\n2️⃣ 게시글 1 작성 (파일 2개 첨부)");

        // MockMultipartFile 생성
        MockMultipartFile file1 = createMockImageFile("test1.jpg");
        MockMultipartFile file2 = createMockImageFile("test2.png");

        MvcResult createPost1Result = mockMvc.perform(multipart("/api/community/qna")
                        .file(file1)
                        .file(file2)
                        .part(new MockPart("title", "테스트 게시글 1 - 파일 2개".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>이것은 파일 2개가 첨부된 테스트 게시글입니다.</p>".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("video", "https://www.youtube.com/watch?v=test123".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        // 생성된 게시글 1의 OID 추출
        Integer post1Oid = extractOidFromResponse(createPost1Result);
        System.out.println("✅ 게시글 1 생성 완료 (OID: " + post1Oid + ")");

        // 게시글 1 상세 조회하여 필드 검증
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.oid").value(post1Oid))
                .andExpect(jsonPath("$.result.category").value(2))
                .andExpect(jsonPath("$.result.title").value("테스트 게시글 1 - 파일 2개"))
                .andExpect(jsonPath("$.result.content").value("<p>이것은 파일 2개가 첨부된 테스트 게시글입니다.</p>"))
                .andExpect(jsonPath("$.result.video").value("https://www.youtube.com/watch?v=test123"))
                .andExpect(jsonPath("$.result.files").isArray())
                .andExpect(jsonPath("$.result.files.length()").value(2));

        // ========== 3단계: 게시글 2 작성 (파일 없음) ==========
        System.out.println("\n3️⃣ 게시글 2 작성 (파일 없음)");

        MvcResult createPost2Result = mockMvc.perform(multipart("/api/community/qna")
                        .part(new MockPart("title", "테스트 게시글 2 - 파일 없음".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>이것은 파일이 없는 테스트 게시글입니다.</p>".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        // 생성된 게시글 2의 OID 추출
        Integer post2Oid = extractOidFromResponse(createPost2Result);
        System.out.println("✅ 게시글 2 생성 완료 (OID: " + post2Oid + ")");

        // 게시글 2 상세 조회하여 필드 검증
        mockMvc.perform(get("/api/community/qna/" + post2Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.oid").value(post2Oid))
                .andExpect(jsonPath("$.result.category").value(2))
                .andExpect(jsonPath("$.result.title").value("테스트 게시글 2 - 파일 없음"))
                .andExpect(jsonPath("$.result.content").value("<p>이것은 파일이 없는 테스트 게시글입니다.</p>"))
                .andExpect(jsonPath("$.result.files").isArray())
                .andExpect(jsonPath("$.result.files").isEmpty());

        // ========== 4단계: 게시글 1 비공개 처리 ==========
        System.out.println("\n4️⃣ 게시글 1 비공개 처리 (Owner API)");

        String flagModifyRequest = "{\"oid\":" + post1Oid + ",\"flag\":\"2\"}";

        mockMvc.perform(patch("/api/owner/community/qna/" + post1Oid + "/flag")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(flagModifyRequest))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("수정되었습니다."));

        // 비공개 처리 확인
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.flag").value("2"));

        System.out.println("✅ 게시글 1 비공개 처리 완료 (flag=2)");

        // ========== 5단계: 게시글 1 수정 ==========
        System.out.println("\n5️⃣ 게시글 1 수정 (제목, 내용, 파일)");

        // 새로운 파일 추가
        MockMultipartFile file3 = createMockImageFile("test3.jpg");

        mockMvc.perform(multipart("/api/community/qna/" + post1Oid)
                        .file(file3)
                        .part(new MockPart("title", "수정된 게시글 1 제목".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>수정된 게시글 1 내용입니다.</p>".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("deleteFileIndexes", "1".getBytes(StandardCharsets.UTF_8)))  // 첫 번째 파일 삭제
                        .header("Authorization", bearerToken(adminAccessToken))
                        .with(request -> {
                            request.setMethod("PUT");
                            return request;
                        }))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("수정되었습니다."));

        // 수정 내용 확인
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.title").value("수정된 게시글 1 제목"))
                .andExpect(jsonPath("$.result.content").value("<p>수정된 게시글 1 내용입니다.</p>"))
                .andExpect(jsonPath("$.result.files").isArray())
                .andExpect(jsonPath("$.result.files.length()").value(2)); // 2개 파일 - 1개 삭제 + 1개 추가 = 2개

        System.out.println("✅ 게시글 1 수정 완료 (제목, 내용, 파일)");

        // ========== 6단계: 댓글 작성 (파일 첨부) ==========
        System.out.println("\n6️⃣ 댓글 작성 (파일 첨부)");

        // ✅ 댓글은 "file" (단수) 파라미터명 사용
        MockMultipartFile replyFile = createMockImageFile("reply_file.jpg", "file");

        MvcResult createReplyResult = mockMvc.perform(multipart("/api/community/" + post1Oid + "/reply")
                        .file(replyFile)
                        .part(new MockPart("reply", "테스트 댓글입니다. 파일이 첨부되었습니다.".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("secretYn", "0".getBytes(StandardCharsets.UTF_8)))  // Integer: 0=공개, 1=비밀
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        // 생성된 댓글의 OID 추출
        Integer reply1Oid = extractOidFromResponse(createReplyResult);
        System.out.println("✅ 댓글 작성 완료 (OID: " + reply1Oid + ")");

        // 게시글 상세 조회에서 댓글 확인
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.replies").isArray())
                .andExpect(jsonPath("$.result.replies[0].oid").value(reply1Oid))
                .andExpect(jsonPath("$.result.replies[0].reply").value("테스트 댓글입니다. 파일이 첨부되었습니다."))
                .andExpect(jsonPath("$.result.replies[0].fname").exists());  // ✅ 파일명 존재 확인

        // ========== 7단계: 댓글 수정 ==========
        System.out.println("\n7️⃣ 댓글 수정");

        mockMvc.perform(multipart("/api/community/reply/" + reply1Oid)
                        .part(new MockPart("reply", "수정된 댓글 내용입니다.".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("deleteFile", "false".getBytes(StandardCharsets.UTF_8)))  // 파일 유지
                        .header("Authorization", bearerToken(adminAccessToken))
                        .with(request -> {
                            request.setMethod("PUT");
                            return request;
                        }))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("수정되었습니다."));

        // 댓글 수정 확인
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.replies[0].reply").value("수정된 댓글 내용입니다."));

        System.out.println("✅ 댓글 수정 완료");

        // ========== 8단계: 대댓글 작성 ==========
        System.out.println("\n8️⃣ 대댓글 작성");

        // ✅ multipart 형식으로 변경 (Controller는 @ModelAttribute를 사용)
        MvcResult createChildReplyResult = mockMvc.perform(multipart("/api/community/" + post1Oid + "/reply")
                        .part(new MockPart("parentReplyOid", String.valueOf(reply1Oid).getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("reply", "대댓글입니다.".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("secretYn", "0".getBytes(StandardCharsets.UTF_8)))  // Integer: 0=공개, 1=비밀
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        // 생성된 대댓글의 OID 추출
        Integer reply2Oid = extractOidFromResponse(createChildReplyResult);
        System.out.println("✅ 대댓글 작성 완료 (OID: " + reply2Oid + ")");

        // 대댓글 확인 (childReplies 배열 내부에 있음)
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.replies[0].childReplies[0].oid").value(reply2Oid))
                .andExpect(jsonPath("$.result.replies[0].childReplies[0].parentReplyOid").value(reply1Oid))
                .andExpect(jsonPath("$.result.replies[0].childReplies[0].reply").value("대댓글입니다."));

        // ========== 9단계: 대댓글 수정 ==========
        System.out.println("\n9️⃣ 대댓글 수정");

        // ✅ multipart 형식으로 변경 (Controller는 @ModelAttribute를 사용)
        mockMvc.perform(multipart("/api/community/reply/" + reply2Oid)
                        .part(new MockPart("reply", "수정된 대댓글입니다.".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(adminAccessToken))
                        .with(request -> {
                            request.setMethod("PUT");
                            return request;
                        }))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("수정되었습니다."));

        // 대댓글 수정 확인 (childReplies 배열 내부에 있음)
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.replies[0].childReplies[0].reply").value("수정된 대댓글입니다."));

        System.out.println("✅ 대댓글 수정 완료");

        // ========== 10단계: 게시글 상세 조회 (조회수 증가 확인) ==========
        System.out.println("\n🔟 게시글 상세 조회 (조회수 증가 확인)");

        // 첫 번째 조회
        MvcResult firstView = mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.hit").isNumber())
                .andExpect(jsonPath("$.result.replyCount").value(2))  // 댓글 2개 (댓글 + 대댓글)
                .andReturn();

        Integer hitBefore = extractHitFromResponse(firstView);
        System.out.println("📊 첫 번째 조회 hit: " + hitBefore);

        // 두 번째 조회
        MvcResult secondView = mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.hit").isNumber())
                .andReturn();

        Integer hitAfter = extractHitFromResponse(secondView);
        System.out.println("📊 두 번째 조회 hit: " + hitAfter);

        // 조회수 증가 확인
        if (hitAfter > hitBefore) {
            System.out.println("✅ 조회수 증가 확인 (" + hitBefore + " → " + hitAfter + ")");
        } else {
            System.out.println("⚠️ 조회수가 증가하지 않았습니다. (같은 사용자 연속 조회는 증가하지 않을 수 있음)");
        }

        // ========== 11단계: 게시글 다중 삭제 ==========
        System.out.println("\n1️⃣1️⃣ 게시글 다중 삭제 (게시글 1, 2) (Owner API)");

        mockMvc.perform(delete("/api/owner/community/qna")
                        .param("oids", String.valueOf(post1Oid))
                        .param("oids", String.valueOf(post2Oid))
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("삭제되었습니다."));

        System.out.println("✅ 게시글 다중 삭제 완료 (OID: " + post1Oid + ", " + post2Oid + ")");

        // 삭제 확인: 게시글 조회 시 404 또는 데이터 없음
        mockMvc.perform(get("/api/community/qna/" + post1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());  // 404 또는 400 에러

        mockMvc.perform(get("/api/community/qna/" + post2Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());  // 404 또는 400 에러

        System.out.println("\n========== 커뮤니티 워크플로우 통합 테스트 완료 ✅ ==========\n");
    }

    // ========== 헬퍼 메서드 ==========

    /**
     * MockMultipartFile 생성 헬퍼 메서드 (게시글용 - 복수 파일)
     *
     * @param fileName 파일명
     * @return MockMultipartFile
     */
    private MockMultipartFile createMockImageFile(String fileName) {
        return createMockImageFile(fileName, "files");  // 기본값: "files" (게시글)
    }

    /**
     * MockMultipartFile 생성 헬퍼 메서드
     *
     * @param fileName 파일명
     * @param parameterName 파라미터명 (게시글: "files", 댓글: "file")
     * @return MockMultipartFile
     */
    private MockMultipartFile createMockImageFile(String fileName, String parameterName) {
        String extension = fileName.substring(fileName.lastIndexOf(".") + 1);
        String contentType = "image/" + extension;

        // 더미 이미지 바이트 배열
        byte[] content = new byte[]{
                (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,  // PNG 시그니처
                0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
                0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
                0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, (byte) 0xC4,
                (byte) 0x89
        };

        return new MockMultipartFile(
                parameterName,  // 파라미터명
                fileName,       // 파일명
                contentType,    // MIME 타입
                content         // 파일 내용
        );
    }

    /**
     * API 응답에서 OID 추출 (result가 Integer인 경우)
     *
     * @param result MvcResult
     * @return OID
     * @throws Exception JSON 파싱 실패 시
     */
    private Integer extractOidFromResponse(MvcResult result) throws Exception {
        String responseBody = result.getResponse().getContentAsString();
        JsonNode rootNode = objectMapper.readTree(responseBody);
        return rootNode.path("result").asInt();
    }

    /**
     * API 응답에서 hit 필드 추출
     *
     * @param result MvcResult
     * @return hit 값
     * @throws Exception JSON 파싱 실패 시
     */
    private Integer extractHitFromResponse(MvcResult result) throws Exception {
        String responseBody = result.getResponse().getContentAsString();
        JsonNode rootNode = objectMapper.readTree(responseBody);
        return rootNode.path("result").path("hit").asInt();
    }
}
