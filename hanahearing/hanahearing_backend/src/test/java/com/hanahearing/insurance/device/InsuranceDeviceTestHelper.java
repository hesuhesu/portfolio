package com.hanahearing.insurance.device;

import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import org.springframework.mock.web.MockMultipartFile;

/**
 * 보험 장치 API 테스트용 헬퍼 클래스
 */
public class InsuranceDeviceTestHelper {

    // testuserSTORE 계정 정보 (AccessoryFileTestHelper와 동일)
    public static final class TestUser {
        public static final String LOGIN_ID = "testuserSTORE";
        public static final Integer USER_ID = 15;
        public static final String NAME = "테스트2";
        public static final String EMAIL = "test3@example.com";
        public static final String MOBILE_PHONE = "010-1234-5678";
        public static final String ROLE = "2"; // 가맹점주
        public static final String STATUS = "A"; // 승인완료
    }

    // 테스트용 토큰들
    public static final class TestTokens {
        // 잘못된 토큰 (서명이 유효하지 않음)
        public static final String INVALID_TOKEN = "eyJhbGciOiJSUzI1NiJ9.INVALID_PAYLOAD.INVALID_SIGNATURE";

        // 다른 사용자 토큰 (권한 테스트용)
        public static final String OTHER_USER_TOKEN = "eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2lkZW50aXR5dG9vbGtpdC5nb29nbGVhcGlzLmNvbS9nb29nbGUuaWRlbnRpdHkuaWRlbnRpdHl0b29sa2l0LnYxLklkZW50aXR5VG9vbGtpdCIsImNsYWltcyI6eyJsb2dpbklkIjoidGVzdHVzZXJPVEhFUiIsInJvbGUiOiIzIiwibW9iaWxlUGhvbmUiOiIwMTAtOTk5OS05OTk5IiwibmFtZSI6Iu2FjOyKpOqzoOqwnSIsInVzZXJJZCI6OTksImVtYWlsIjoidGVzdG90aGVyQGV4YW1wbGUuY29tIiwic3RhdHVzIjoiQSJ9LCJleHAiOjE3NTIwNTMzMDAsImlhdCI6MTc1MjA1MTUwMCwiaXNzIjo5OSwic3ViIjo5OSwidWlkIjo5OX0.OTHER_USER_SIGNATURE";
    }

    // 테스트용 보청기 장치 급여지급 청구 ID들
    public static final class TestInsuranceDevice {
        // testuserSTORE가 접근 가능한 보청기 장치 급여지급 청구 ID
        public static final Long VALID_INSURANCE_DEVICE_ID = 1L;

        // testuserSTORE가 접근 불가능한 보청기 장치 급여지급 청구 ID
        public static final Long UNAUTHORIZED_INSURANCE_DEVICE_ID = 999L;

        // 존재하지 않는 보청기 장치 급여지급 청구 ID
        public static final Long NON_EXISTENT_INSURANCE_DEVICE_ID = 99999L;
    }

    // 테스트 파일 생성기 (Device 모듈 전용)
    public static final class FileFixtures {

        /**
         * 청력검사지 PDF 파일 생성
         */
        public static MockMultipartFile createHearingTestFile() {
            return new MockMultipartFile(
                    "file",
                    "hearing_test_result.pdf",
                    "application/pdf",
                    "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF".getBytes()
            );
        }

        /**
         * 피팅리포트 PDF 파일 생성
         */
        public static MockMultipartFile createFittingReportFile() {
            return new MockMultipartFile(
                    "file",
                    "fitting_report.pdf",
                    "application/pdf",
                    "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF".getBytes()
            );
        }

        /**
         * 자부담 영수증 PDF 파일 생성
         */
        public static MockMultipartFile createPaymentReceiptFile() {
            return new MockMultipartFile(
                    "file",
                    "payment_receipt.pdf",
                    "application/pdf",
                    "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF".getBytes()
            );
        }

        /**
         * 세금계산서 PDF 파일 생성
         */
        public static MockMultipartFile createTaxInvoiceFile() {
            return new MockMultipartFile(
                    "file",
                    "tax_invoice.pdf",
                    "application/pdf",
                    "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF".getBytes()
            );
        }

        /**
         * 신분증 이미지 파일 생성
         */
        public static MockMultipartFile createIdentificationFile() {
            return new MockMultipartFile(
                    "file",
                    "identification.jpg",
                    "image/jpeg",
                    "fake-jpeg-identification-content".getBytes()
            );
        }

        /**
         * 서명 파일 생성
         */
        public static MockMultipartFile createSignatureFile() {
            return new MockMultipartFile(
                    "sign",
                    "signature.png",
                    "image/png",
                    "fake-png-signature-content".getBytes()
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
    }

    // API 경로 상수
    public static final class ApiPaths {
        public static final String SEARCH = "/api/insurance/device/search";
        public static final String GET_DETAIL = "/api/insurance/device/sale/{insuranceDeviceId}";
        public static final String UPLOAD_FILE = "/api/insurance/device/{insuranceDeviceId}/files";
        public static final String REPLACE_FILE = "/api/insurance/device/{insuranceDeviceId}/files";
        public static final String DELETE_FILE = "/api/insurance/device/{insuranceDeviceId}/files";
        public static final String GENERATE_PDF = "/api/insurance/device/{insuranceDeviceId}/pdf";
        public static final String UPDATE_SUITABLE_CLAIM = "/api/insurance/device/{insuranceDeviceId}/suitable-management-claim";
        public static final String ADD_SIGN = "/api/insurance/device/{insuranceDeviceId}/sign";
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
        public static final String DATA = "$.data";
        public static final String FILE_KEY = "$.result.fileKey";
        public static final String FILE_URL = "$.result.fileUrl";
        /** POST 업로드 응답 result가 파일 배열일 때 */
        public static final String UPLOAD_RESULT_FILE_KEY = "$.result[0].fileKey";
        public static final String UPLOAD_RESULT_FILE_URL = "$.result[0].fileUrl";
    }

    // 파일 타입 테스트 데이터 (Device 모듈 전용)
    public static final class FileTypeData {
        public static final InsuranceDeviceFileType[] ALL_FILE_TYPES = {
                InsuranceDeviceFileType.HEARING_TEST,
                InsuranceDeviceFileType.FITTING_REPORT,
                InsuranceDeviceFileType.PAYMENT_RECEIPT,
                InsuranceDeviceFileType.TAX_INVOICE,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM,
                InsuranceDeviceFileType.AUTHORIZATION,
                InsuranceDeviceFileType.IDENTIFICATION,
                InsuranceDeviceFileType.OTHER_DOCUMENTS
        };

        public static final InsuranceDeviceFileType DEFAULT_FILE_TYPE = InsuranceDeviceFileType.HEARING_TEST;
    }

    // 검색 요청 테스트 데이터
    public static final class SearchRequestData {
        public static final Integer VALID_FRANCHISE_ID = 1;
        public static final String VALID_MANUFACTURER_ID = "1";
        public static final String VALID_PRODUCT_ID = "1";
        public static final Integer DEFAULT_PAGE = 1;
        public static final Integer DEFAULT_SIZE = 10;
    }

    // 적합관리청구서 테스트 데이터
    public static final class SuitableManagementClaimData {
        public static final String FORM1_NAME = "테스트고객";
        public static final String FORM1_JUMIN = "123456-1234567";
        public static final String FORM1_PHONE = "010-1234-5678";
        public static final String FORM2_MODEL = "테스트보청기모델";
        public static final String FORM2_JEJO = "TEST123456";
        public static final String FORM2_RL = "R";
        public static final String FORM2_COMP = "테스트제조사";
        public static final String FORM4_CHASU = "1";
    }
}
