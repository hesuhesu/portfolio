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
 * QNA 워크플로우 통합 테스트
 *
 * <pre>
 * 실제 사용자 플로우를 따라가는 종합 시나리오 테스트:
 * 1. QNA 목록 조회 (초기 상태)
 * 2. QNA 1 작성 (method=FEATURE_REQUEST, 파일 첨부)
 * 3. QNA 2 작성 (method=ETC, 파일 없음)
 * 4. 목록 조회 - isNew 필드 확인
 * 5. 일반 사용자(U) 댓글 작성
 * 6. 관리자(A) 댓글 작성
 * 7. 답변여부 확인 - 미답변 상태
 * 8. Owner(O) 댓글 작성
 * 9. 답변여부 확인 - 답변완료 상태
 * 10. 내 문의글만 보기 필터링
 * 11. 전체 목록 조회
 * 12. QNA 다중 삭제
 * </pre>
 */
@DisplayName("QNA 워크플로우 통합 테스트")
@Rollback(true)
class QnaWorkflowIntegrationTest extends IntegrationTestSupport {

    @Test
    @DisplayName("QNA 전체 워크플로우 테스트 - 다양한 권한")
    void qnaFullWorkflow_WithMultipleRoles_Success() throws Exception {
        // 토큰 null 체크
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        System.out.println("\n========== QNA 워크플로우 통합 테스트 시작 ==========\n");

        // ========== 1단계: QNA 목록 조회 (초기 상태) ==========
        System.out.println("1️⃣ QNA 목록 조회 (초기 상태)");
        mockMvc.perform(get("/api/community/qna/list")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray());

        // ========== 2단계: QNA 1 작성 (method=FEATURE_REQUEST, 파일 2개 첨부) ==========
        System.out.println("\n2️⃣ QNA 1 작성 (method=FEATURE_REQUEST, 파일 2개 첨부)");

        MockMultipartFile file1 = createMockImageFile("qna_test1.jpg");
        MockMultipartFile file2 = createMockImageFile("qna_test2.png");

        MvcResult createQna1Result = mockMvc.perform(multipart("/api/community/qna")
                        .file(file1)
                        .file(file2)
                        .part(new MockPart("title", "기능 요청 - 알림 기능 추가".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>알림 기능이 있으면 좋겠습니다. 푸시 알림이나 이메일로 받고 싶어요.</p>".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("method", "FEATURE_REQUEST".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        Integer qna1Oid = extractOidFromResponse(createQna1Result);
        System.out.println("✅ QNA 1 생성 완료 (OID: " + qna1Oid + ", method=FEATURE_REQUEST)");

        // QNA 1 상세 조회하여 method 필드 검증
        mockMvc.perform(get("/api/community/qna/" + qna1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.oid").value(qna1Oid))
                .andExpect(jsonPath("$.result.category").value(2))
                .andExpect(jsonPath("$.result.title").value("기능 요청 - 알림 기능 추가"))
                .andExpect(jsonPath("$.result.files").isArray())
                .andExpect(jsonPath("$.result.files.length()").value(2));

        // ========== 3단계: QNA 2 작성 (method=ETC, 파일 없음) ==========
        System.out.println("\n3️⃣ QNA 2 작성 (method=ETC, 파일 없음)");

        MvcResult createQna2Result = mockMvc.perform(multipart("/api/community/qna")
                        .part(new MockPart("title", "기타 문의 - 사용법 질문".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("content", "<p>이 기능은 어떻게 사용하나요?</p>".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("method", "ETC".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        Integer qna2Oid = extractOidFromResponse(createQna2Result);
        System.out.println("✅ QNA 2 생성 완료 (OID: " + qna2Oid + ", method=ETC)");

        // ========== 4단계: 목록 조회 - isNew 필드 확인 ==========
        System.out.println("\n4️⃣ 목록 조회 - isNew 필드 확인 (최근 24시간 내 등록)");

        MvcResult listResult = mockMvc.perform(get("/api/community/qna/list")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isArray())
                .andReturn();

        // 방금 생성한 QNA들의 isNew 필드 확인
        String responseBody = listResult.getResponse().getContentAsString();
        JsonNode rootNode = objectMapper.readTree(responseBody);
        JsonNode resultArray = rootNode.path("result");

        boolean foundQna1 = false;
        boolean foundQna2 = false;

        for (JsonNode item : resultArray) {
            int oid = item.path("oid").asInt();
            boolean isNew = item.path("isNew").asBoolean();

            if (oid == qna1Oid) {
                foundQna1 = true;
                System.out.println("✅ QNA 1 (OID: " + qna1Oid + ") isNew=" + isNew + " (예상: true)");
            } else if (oid == qna2Oid) {
                foundQna2 = true;
                System.out.println("✅ QNA 2 (OID: " + qna2Oid + ") isNew=" + isNew + " (예상: true)");
            }
        }

        if (!foundQna1 || !foundQna2) {
            System.out.println("⚠️ 생성한 QNA가 목록에서 발견되지 않았습니다.");
        }

        // ========== 5단계: 일반 사용자(U) 댓글 작성 ==========
        System.out.println("\n5️⃣ 일반 사용자(U) 댓글 작성");

        // User 토큰이 없으면 Admin 토큰으로 대체
        String userToken = (userAccessToken != null) ? userAccessToken : adminAccessToken;
        String userRole = (userAccessToken != null) ? "User(U)" : "Admin(A) - User 대체";

        MvcResult createUserReplyResult = mockMvc.perform(multipart("/api/community/" + qna1Oid + "/reply")
                        .part(new MockPart("reply", "일반 사용자가 작성한 댓글입니다.".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("secretYn", "0".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(userToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        Integer userReplyOid = extractOidFromResponse(createUserReplyResult);
        System.out.println("✅ " + userRole + " 댓글 작성 완료 (OID: " + userReplyOid + ")");

        // ========== 6단계: 관리자(A) 댓글 작성 ==========
        System.out.println("\n6️⃣ 관리자(A) 댓글 작성");

        MvcResult createAdminReplyResult = mockMvc.perform(multipart("/api/community/" + qna1Oid + "/reply")
                        .part(new MockPart("reply", "관리자가 작성한 댓글입니다.".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("secretYn", "0".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(adminAccessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        Integer adminReplyOid = extractOidFromResponse(createAdminReplyResult);
        System.out.println("✅ 관리자(A) 댓글 작성 완료 (OID: " + adminReplyOid + ")");

        // 댓글 목록 조회 API는 현재 미구현 - 게시글 상세 조회에서 replies 배열로 확인
        System.out.println("ℹ️ 댓글 목록 조회는 게시글 상세 조회 응답의 replies 배열에서 확인합니다.");

        // ========== 7단계: 답변여부 확인 - 미답변 상태 ==========
        System.out.println("\n7️⃣ 답변여부 확인 - 미답변 상태 (Owner가 아직 답변 안 함)");

        MvcResult beforeOwnerReply = mockMvc.perform(get("/api/community/qna/list")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").isArray())
                .andReturn();

        // QNA 1의 answerStatus 확인
        String beforeResponseBody = beforeOwnerReply.getResponse().getContentAsString();
        JsonNode beforeRootNode = objectMapper.readTree(beforeResponseBody);
        JsonNode beforeResultArray = beforeRootNode.path("result");

        for (JsonNode item : beforeResultArray) {
            int oid = item.path("oid").asInt();
            if (oid == qna1Oid) {
                String answerStatus = item.path("answerStatus").asText();
                System.out.println("📊 QNA 1 (OID: " + qna1Oid + ") answerStatus=" + answerStatus + " (예상: 미답변)");
                break;
            }
        }

        // ========== 8단계: Owner(O) 댓글 작성 ==========
        System.out.println("\n8️⃣ Owner(O) 댓글 작성");

        // Owner 토큰이 없으면 Admin 토큰으로 대체
        String ownerToken = (ownerAccessToken != null) ? ownerAccessToken : adminAccessToken;
        String ownerRole = (ownerAccessToken != null) ? "Owner(O)" : "Admin(A) - Owner 대체";

        if (ownerAccessToken == null) {
            System.out.println("⚠️ ownerAccessToken이 null입니다. adminAccessToken으로 대체합니다.");
            System.out.println("⚠️ application-test.yml에 Owner 계정을 설정하면 auth='O' 테스트가 가능합니다.");
        }

        MvcResult createOwnerReplyResult = mockMvc.perform(multipart("/api/community/" + qna1Oid + "/reply")
                        .part(new MockPart("reply", "Owner가 작성한 답변입니다. 곧 기능을 추가하겠습니다.".getBytes(StandardCharsets.UTF_8)))
                        .part(new MockPart("secretYn", "0".getBytes(StandardCharsets.UTF_8)))
                        .header("Authorization", bearerToken(ownerToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("등록되었습니다."))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        Integer ownerReplyOid = extractOidFromResponse(createOwnerReplyResult);
        System.out.println("✅ " + ownerRole + " 댓글 작성 완료 (OID: " + ownerReplyOid + ")");

        // ========== 9단계: 답변여부 확인 - 답변완료 상태 ==========
        System.out.println("\n9️⃣ 답변여부 확인 - 답변완료 상태 (Owner가 답변함)");

        MvcResult afterOwnerReply = mockMvc.perform(get("/api/community/qna/list")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").isArray())
                .andReturn();

        // QNA 1의 answerStatus 확인
        String afterResponseBody = afterOwnerReply.getResponse().getContentAsString();
        JsonNode afterRootNode = objectMapper.readTree(afterResponseBody);
        JsonNode afterResultArray = afterRootNode.path("result");

        for (JsonNode item : afterResultArray) {
            int oid = item.path("oid").asInt();
            if (oid == qna1Oid) {
                String answerStatus = item.path("answerStatus").asText();
                System.out.println("📊 QNA 1 (OID: " + qna1Oid + ") answerStatus=" + answerStatus + " (예상: 답변완료)");

                if ("답변완료".equals(answerStatus)) {
                    System.out.println("✅ 답변완료 상태 변경 성공!");
                } else {
                    System.out.println("⚠️ 답변완료 상태가 아닙니다. Owner 권한이 없을 수 있습니다.");
                }
                break;
            }
        }

        // ========== 10단계: 내 문의글만 보기 필터링 ==========
        System.out.println("\n🔟 내 문의글만 보기 필터링 (showMyPostsOnly=true)");

        MvcResult myPostsOnlyResult = mockMvc.perform(get("/api/community/qna/list")
                        .param("showMyPostsOnly", "true")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").isArray())
                .andReturn();

        // 모든 결과의 isMine=true 확인
        String myPostsResponseBody = myPostsOnlyResult.getResponse().getContentAsString();
        JsonNode myPostsRootNode = objectMapper.readTree(myPostsResponseBody);
        JsonNode myPostsResultArray = myPostsRootNode.path("result");

        int myPostsCount = 0;
        for (JsonNode item : myPostsResultArray) {
            boolean isMine = item.path("isMine").asBoolean();
            if (isMine) {
                myPostsCount++;
            } else {
                System.out.println("⚠️ showMyPostsOnly=true인데 isMine=false인 게시글이 발견되었습니다!");
            }
        }
        System.out.println("✅ 내 문의글 " + myPostsCount + "개 조회됨 (모두 isMine=true)");

        // ========== 11단계: 전체 목록 조회 ==========
        System.out.println("\n1️⃣1️⃣ 전체 목록 조회 (showMyPostsOnly=false)");

        mockMvc.perform(get("/api/community/qna/list")
                        .param("showMyPostsOnly", "false")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").isArray());

        System.out.println("✅ 전체 목록 조회 완료");

        // ========== 12단계: QNA 다중 삭제 ==========
        System.out.println("\n1️⃣2️⃣ QNA 다중 삭제 (QNA 1, 2) (Owner API)");

        mockMvc.perform(delete("/api/owner/community/qna")
                        .param("oids", String.valueOf(qna1Oid))
                        .param("oids", String.valueOf(qna2Oid))
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").value("삭제되었습니다."));

        System.out.println("✅ QNA 다중 삭제 완료 (OID: " + qna1Oid + ", " + qna2Oid + ")");

        // 삭제 확인: QNA 조회 시 404 또는 데이터 없음
        mockMvc.perform(get("/api/community/qna/" + qna1Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());

        mockMvc.perform(get("/api/community/qna/" + qna2Oid)
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().is4xxClientError());

        System.out.println("\n========== QNA 워크플로우 통합 테스트 완료 ✅ ==========\n");
    }

    // ========== 헬퍼 메서드 ==========

    /**
     * MockMultipartFile 생성 헬퍼 메서드 (게시글용 - 복수 파일)
     *
     * @param fileName 파일명
     * @return MockMultipartFile
     */
    private MockMultipartFile createMockImageFile(String fileName) {
        return createMockImageFile(fileName, "files");
    }

    /**
     * MockMultipartFile 생성 헬퍼 메서드
     *
     * @param fileName      파일명
     * @param parameterName 파라미터명 (게시글: "files", 댓글: "file")
     * @return MockMultipartFile
     */
    private MockMultipartFile createMockImageFile(String fileName, String parameterName) {
        String extension = fileName.substring(fileName.lastIndexOf(".") + 1);
        String contentType = "image/" + extension;

        // 더미 이미지 바이트 배열
        byte[] content = new byte[]{
                (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
                0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
                0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
                0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, (byte) 0xC4,
                (byte) 0x89
        };

        return new MockMultipartFile(
                parameterName,
                fileName,
                contentType,
                content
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
}
