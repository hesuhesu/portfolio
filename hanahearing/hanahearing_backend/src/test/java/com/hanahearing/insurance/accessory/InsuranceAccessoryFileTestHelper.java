package com.hanahearing.insurance.accessory;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.enums.InsuranceFileType;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 보험 파일 API 테스트용 헬퍼 클래스
 */
public class InsuranceAccessoryFileTestHelper {

    // testuserSTORE 계정 정보
    public static final class TestUser {
        public static final String LOGIN_ID = "testuserSTORE";
        public static final String PASSWORD = "1234";
        public static final Integer USER_ID = 15;
        public static final String NAME = "테스트2";
        public static final String EMAIL = "test3@example.com";
        public static final String MOBILE_PHONE = "010-1234-5678";
        public static final String ROLE = "2"; // 가맹점주
        public static final String STATUS = "A"; // 승인완료
    }

    /**
     * 로그인 API를 호출하여 액세스 토큰을 발급받습니다.
     *
     * @param mockMvc MockMvc 인스턴스
     * @param objectMapper ObjectMapper 인스턴스
     * @return 발급받은 액세스 토큰
     * @throws Exception 로그인 실패 시
     */
    public static String getAccessToken(MockMvc mockMvc, ObjectMapper objectMapper) throws Exception {
        String loginRequest = String.format(
                "{\"loginId\":\"%s\",\"password\":\"%s\"}",
                TestUser.LOGIN_ID,
                TestUser.PASSWORD
        );

        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginRequest))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode jsonNode = objectMapper.readTree(result.getResponse().getContentAsString());
        return jsonNode.get("result").get("accessToken").asText();
    }

    // 테스트용 토큰들
    public static final class TestTokens {
        // 잘못된 토큰 (서명이 유효하지 않음)
        public static final String INVALID_TOKEN = "eyJhbGciOiJSUzI1NiJ9.INVALID_PAYLOAD.INVALID_SIGNATURE";

        // 다른 사용자 토큰 (권한 테스트용)
        public static final String OTHER_USER_TOKEN = "eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2lkZW50aXR5dG9vbGtpdC5nb29nbGVhcGlzLmNvbS9nb29nbGUuaWRlbnRpdHkuaWRlbnRpdHl0b29sa2l0LnYxLklkZW50aXR5VG9vbGtpdCIsImNsYWltcyI6eyJsb2dpbklkIjoidGVzdHVzZXJPVEhFUiIsInJvbGUiOiIzIiwibW9iaWxlUGhvbmUiOiIwMTAtOTk5OS05OTk5IiwibmFtZSI6Iu2FjOyKpOqzoOqwnSIsInVzZXJJZCI6OTksImVtYWlsIjoidGVzdG90aGVyQGV4YW1wbGUuY29tIiwic3RhdHVzIjoiQSJ9LCJleHAiOjE3NTIwNTMzMDAsImlhdCI6MTc1MjA1MTUwMCwiaXNzIjo5OSwic3ViIjo5OSwidWlkIjo5OX0.OTHER_USER_SIGNATURE";
    }

    // 테스트용 보조기기 급여지급 청구 ID들
    public static final class TestInsuranceAccessory {
        // testuserSTORE가 접근 가능한 보조기기 급여지급 청구 ID
        public static final Long VALID_INSURANCE_ACCESSORY_ID = 162L;

        // testuserSTORE가 접근 불가능한 보조기기 급여지급 청구 ID
        public static final Long UNAUTHORIZED_INSURANCE_ACCESSORY_ID = 999L;

        // 존재하지 않는 보조기기 급여지급 청구 ID
        public static final Long NON_EXISTENT_INSURANCE_ACCESSORY_ID = 99999L;
    }

    // 테스트 파일 생성기
    public static final class FileFixtures {

        /**
         * 기본 PDF 파일 생성 (1페이지)
         */
        public static MockMultipartFile createPdfFile() {
            return new MockMultipartFile(
                    "file",
                    "prescription.pdf",
                    "application/pdf",
                    "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF".getBytes()
            );
        }

        /**
         * 다중 페이지 PDF 파일 생성 (3페이지)
         */
        public static MockMultipartFile createMultiPagePdfFile() {
            return new MockMultipartFile(
                    "file",
                    "multi_page_document.pdf",
                    "application/pdf",
                    "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R 4 0 R 5 0 R]\n/Count 3\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\n4 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\n5 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 6\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \n0000000200 00000 n \n0000000275 00000 n \ntrailer\n<<\n/Size 6\n/Root 1 0 R\n>>\nstartxref\n350\n%%EOF".getBytes()
            );
        }

        /**
         * 기본 이미지 파일 생성
         */
        public static MockMultipartFile createImageFile() {
            return new MockMultipartFile(
                    "file",
                    "hearing_aid_barcode.jpg",
                    "image/jpeg",
                    "fake-jpeg-content".getBytes()
            );
        }

        /**
         * 텍스트 파일 생성
         */
        public static MockMultipartFile createTextFile() {
            return new MockMultipartFile(
                    "file",
                    "document.txt",
                    "text/plain",
                    "Test document content for insurance accessory file upload".getBytes()
            );
        }

        /**
         * 빈 파일 생성
         */
        public static MockMultipartFile createEmptyFile() {
            return new MockMultipartFile(
                    "file",
                    "empty.pdf",
                    "application/pdf",
                    new byte[0]
            );
        }

        /**
         * 대용량 파일 생성 (1MB)
         */
        public static MockMultipartFile createLargeFile() {
            byte[] largeContent = new byte[1024 * 1024]; // 1MB
            for (int i = 0; i < largeContent.length; i++) {
                largeContent[i] = (byte) (i % 256);
            }
            return new MockMultipartFile(
                    "file",
                    "large_document.pdf",
                    "application/pdf",
                    largeContent
            );
        }

        /**
         * 특수 문자가 포함된 파일명 파일 생성
         */
        public static MockMultipartFile createSpecialCharacterFilenameFile() {
            return new MockMultipartFile(
                    "file",
                    "테스트_파일명_특수문자!@#$%^&()_20250123.pdf",
                    "application/pdf",
                    "Test content with special character filename".getBytes()
            );
        }

        /**
         * 파일명이 null인 파일 생성
         */
        public static MockMultipartFile createNullFilenameFile() {
            return new MockMultipartFile(
                    "file",
                    null,
                    "application/pdf",
                    "Test content with null filename".getBytes()
            );
        }

        /**
         * 파일명이 빈 문자열인 파일 생성
         */
        public static MockMultipartFile createEmptyFilenameFile() {
            return new MockMultipartFile(
                    "file",
                    "",
                    "application/pdf",
                    "Test content with empty filename".getBytes()
            );
        }
    }

    // API 경로 상수
    public static final class ApiPaths {
        public static final String UPLOAD_FILE = "/api/insurance/accessory/{insuranceAccessoryId}/files";
        public static final String REPLACE_FILE = "/api/insurance/accessory/{insuranceAccessoryId}/files";
        public static final String DELETE_FILE = "/api/insurance/accessory/{insuranceAccessoryId}/files";
        public static final String DOWNLOAD_FILE = "/hanahearingFile/{domain}/{key}";
        public static final String GET_DETAIL = "/api/insurance/accessory/sale/{insuranceAccessoryId}";
    }

    // HTTP 헤더 상수
    public static final class Headers {
        public static final String AUTHORIZATION = "Authorization";
        public static final String BEARER_PREFIX = "Bearer ";

        public static String createAuthHeader(String token) {
            return BEARER_PREFIX + token;
        }
    }

    // 테스트 결과 검증용 상수
    public static final class ResponseFields {
        public static final String RESULT = "$.result";
        public static final String CODE = "$.code";
        public static final String MESSAGE = "$.message";
    }

    // 파일 타입 테스트 데이터
    public static final class FileTypeData {
        public static final InsuranceFileType[] ALL_FILE_TYPES = {
                InsuranceFileType.PRESCRIPTION,
                InsuranceFileType.PRESCRIPTION_TEST,
                InsuranceFileType.PAYMENT_RECEIPT,
                InsuranceFileType.TAX_INVOICE,
                InsuranceFileType.HEARING_AID_BARCODE,
                InsuranceFileType.IDENTIFICATION,
                InsuranceFileType.INSPECTION_CONFIRMATION,
                InsuranceFileType.INSPECTION_CONFIRMATION_TEST,
                InsuranceFileType.OTHER_DOCUMENTS
        };

        public static final InsuranceFileType DEFAULT_FILE_TYPE = InsuranceFileType.PRESCRIPTION;
    }
}
