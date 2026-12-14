package com.hanahearing.insurance.accessory.fixture;

import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.insurance.accessory.controller.req.AuthorizationReq;
import com.hanahearing.insurance.accessory.controller.req.PaymentClaimReq;
import com.hanahearing.insurance.accessory.controller.req.StandardContractReq;
import org.springframework.mock.web.MockMultipartFile;

import java.time.LocalDateTime;

/**
 * InsuranceAccessory 관련 테스트 데이터 생성 팩토리
 */
public class InsuranceAccessoryTestDataFactory {

    // 테스트용 상수
    public static final Long VALID_INSURANCE_DOCUMENT_ID = 1L;
    public static final Long VALID_CUSTOMER_ID = 1L;
    public static final Long VALID_PRODUCT_ID = 100L;
    public static final Long VALID_FRANCHISE_ID = 4L;
    public static final Long VALID_SALE_ID = 1000L;

    /**
     * 기본 InsuranceDocument 생성
     */
    public static InsuranceDocument createInsuranceDocument(Long id) {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(id);
        doc.setCustomerId(VALID_CUSTOMER_ID);
        doc.setProductId(VALID_PRODUCT_ID);
        doc.setFranchiseId(VALID_FRANCHISE_ID);
        doc.setSaleId(VALID_SALE_ID);
        return doc;
    }

    /**
     * PaymentClaim 생성
     */
    public static InsurancePaymentClaim createPaymentClaim(Long docId) {
        InsurancePaymentClaim claim = new InsurancePaymentClaim();
        claim.setInsuranceDocumentId(docId);

        // Form1: 수급자 정보
        claim.setForm1Name("홍길동");
        claim.setForm1Jumin("900101-");
        claim.setForm1Tel("02-1234-5678");
        claim.setForm1Phone("010-1234-5678");
        claim.setForm1Disable("청각장애");
        claim.setForm1DisableDegree("중증");

        // Form2: 보조기기 정보
        claim.setForm2Name("보청기");
        claim.setForm2BuyDt("2025-01-15");
        claim.setForm2Model("TEST-MODEL-001");
        claim.setForm2Company("테스트제조사");
        claim.setForm2MadeDt("2025-01-01");
        claim.setForm2Serial("SN-12345678");
        claim.setForm2Code("SC-001");

        // Form3: 청구인 정보
        claim.setForm3Name("");
        claim.setForm3Jumin("");
        claim.setForm3Relation("");
        claim.setForm3Tel("");
        claim.setForm3Phone("");
        claim.setForm3CompanyName("테스트센터");
        claim.setForm3CompanyNumber("123-45-67890");
        claim.setForm3Representative("대표자");
        claim.setForm3CompanyTel("02-9876-5432");
        claim.setForm3CompanyPhone("010-9876-5432");

        // Form4: 구입처 정보
        claim.setForm4Name("테스트센터");
        claim.setForm4Representative("대표자");
        claim.setForm4Number("123-45-67890");
        claim.setForm4Tel("02-9876-5432");
        claim.setForm4Address("서울시 강남구 테스트로 123");

        // Form5~9: 금액 정보
        claim.setForm5Standard1("1310000");
        claim.setForm6Notice1("1310000");
        claim.setForm7Amount1("1000000");
        claim.setForm8Amount1("100000");
        claim.setForm9Amount1("900000");

        // Form10: 계좌 정보
        claim.setForm10Bank("테스트은행");
        claim.setForm10Account("123-456-789012");
        claim.setForm10Owner("홍길동");
        claim.setForm10AccountType(InsurancePaymentClaim.AccountType.BENEFICIARY);

        // Form11: 청구인 정보
        claim.setForm11Name("홍길동");
        claim.setForm11Jumin("900101-");
        claim.setForm11Relation("본인");
        claim.setForm11Phone("010-1234-5678");
        claim.setForm11Date("2025-01-20");

        claim.setCreatedAt(LocalDateTime.now());
        claim.setUpdatedAt(LocalDateTime.now());

        return claim;
    }

    /**
     * StandardContract 생성
     */
    public static InsuranceStandardContract createStandardContract(Long docId) {
        InsuranceStandardContract contract = new InsuranceStandardContract();
        contract.setInsuranceDocumentId(docId);

        // 보청기 정보
        contract.setRightModel("우측보청기모델");
        contract.setRightManufacturer("우측제조사");
        contract.setRightType("귀걸이형");
        contract.setRightPrice("500,000");
        contract.setLeftModel("좌측보청기모델");
        contract.setLeftManufacturer("좌측제조사");
        contract.setLeftType("귀걸이형");
        contract.setLeftPrice("500,000");
        contract.setTotal("1,000,000");
        contract.setContractDt("2025-01-15");

        // Form1: 수급자 정보
        contract.setForm1Name("홍길동");
        contract.setForm1BirthDate("1990-01-01");
        contract.setForm1PhoneNumber("010-1234-5678");
        contract.setForm1Address("서울시 강남구 테스트로 123");

        // Form2: 판매자 정보
        contract.setForm2Name("테스트센터");
        contract.setForm2BusinessNumber("123-45-67890");
        contract.setForm2OwnerName("대표자");
        contract.setForm2PhoneNumber("02-9876-5432");
        contract.setForm2Address("서울시 강남구 판매로 456");

        // Form3: 대리인 정보 (빈 값)
        contract.setForm3Name(null);
        contract.setForm3Relationship(null);
        contract.setForm3BirthDate(null);
        contract.setForm3PhoneNumber(null);
        contract.setForm3Address(null);

        contract.setCreatedAt(LocalDateTime.now());
        contract.setUpdatedAt(LocalDateTime.now());

        return contract;
    }

    /**
     * Authorization 생성
     */
    public static InsuranceAuthorization createAuthorization(Long docId) {
        InsuranceAuthorization auth = new InsuranceAuthorization();
        auth.setInsuranceDocumentId(docId);
        auth.setContractDt("2025-01-15");

        // Form1: 위임인 정보
        auth.setForm1Name("홍길동");
        auth.setForm1Jumin("900101-");
        auth.setForm1PhoneNumber("010-1234-5678");
        auth.setForm1LegalName("");
        auth.setForm1LegalBirthDate("");
        auth.setForm1LegalRelation("");
        auth.setForm1SmsAgree(true);

        // Form2: 판매업자 정보
        auth.setForm2Name("테스트센터");
        auth.setForm2BusinessNumber("123-45-67890");
        auth.setForm2OwnerName("대표자");
        auth.setForm2PhoneNumber("02-9876-5432");

        // Form3: 위임 사항
        auth.setForm3Remark("급여지급청구 위임");

        auth.setWrittenDate("2025-01-20");
        auth.setCreatedAt(LocalDateTime.now());
        auth.setUpdatedAt(LocalDateTime.now());

        return auth;
    }

    /**
     * InsuranceAccessoryFile 생성
     */
    public static InsuranceAccessoryFile createFile(Long docId, InsuranceFileType fileType) {
        InsuranceAccessoryFile file = new InsuranceAccessoryFile();
        file.setInsuranceDocumentId(docId);
        file.setFileType(fileType);
        file.setFileKey("test-file-key-" + fileType.name());
        file.setFileUrl("insurance_accessory/" + docId + "/");
        file.setFileOrgName("test-file-" + fileType.name() + ".pdf");
        file.setCreatedAt(LocalDateTime.now());
        file.setUpdatedAt(LocalDateTime.now());
        return file;
    }

    /**
     * 서명 이미지 MockMultipartFile 생성
     */
    public static MockMultipartFile createSignatureFile() {
        // 최소한의 PNG 헤더 (8x8 투명 PNG)
        byte[] pngData = new byte[]{
            (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
            0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,         // IHDR chunk
            0x00, 0x00, 0x00, 0x08, 0x00, 0x00, 0x00, 0x08,         // 8x8 dimensions
            0x08, 0x06, 0x00, 0x00, 0x00, (byte) 0xC4, 0x0F, (byte) 0xBE,
            (byte) 0x8B, 0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E,  // IEND chunk
            0x44, (byte) 0xAE, 0x42, 0x60, (byte) 0x82
        };

        return new MockMultipartFile(
            "sign",
            "signature.png",
            "image/png",
            pngData
        );
    }

    /**
     * PDF MockMultipartFile 생성
     */
    public static MockMultipartFile createPdfFile(String filename) {
        return new MockMultipartFile(
            "file",
            filename,
            "application/pdf",
            "%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000125 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF".getBytes()
        );
    }

    /**
     * PaymentClaimReq 생성 (업데이트 요청용)
     */
    public static PaymentClaimReq createPaymentClaimReq() {
        PaymentClaimReq req = new PaymentClaimReq();
        req.setStandardAmount1("1310000");
        req.setNotifiedAmount1("1310000");
        req.setActualPurchaseAmount1("1000000");
        req.setSelfPaymentAmount1("100000");
        req.setClaimAmount1("900000");
        req.setContractYear("2025");
        req.setContractMonth("01");
        req.setContractDay("20");
        return req;
    }

    /**
     * StandardContractReq 생성 (업데이트 요청용)
     */
    public static StandardContractReq createStandardContractReq() {
        StandardContractReq req = new StandardContractReq();
        // 필요한 필드 설정
        return req;
    }

    /**
     * AuthorizationReq 생성 (업데이트 요청용)
     */
    public static AuthorizationReq createAuthorizationReq() {
        AuthorizationReq req = new AuthorizationReq();
        // 필요한 필드 설정
        return req;
    }

    /**
     * User 생성 (테스트용)
     */
    public static User createTestUser() {
        User user = new User();
        user.setUserId(15);
        user.setLoginId("testuserSTORE");
        user.setName("테스트2");
        user.setEmail("test3@example.com");
        user.setMobilePhone("010-1234-5678");
        user.setRole("2");
        user.setStatus("A");
        return user;
    }

    /**
     * 직영점(hh) Franchise 생성
     */
    public static Franchise createHeadquarterFranchise() {
        Franchise franchise = new Franchise();
        franchise.setFranchiseId(1);
        franchise.setFranchiseCode("hh");
        franchise.setCenterName("하나히어링 본사");
        franchise.setName("대표자");
        franchise.setRegistrationNumber("123-45-67890");
        franchise.setPhone("02-1234-5678");
        franchise.setAddress1("서울시 강남구");
        franchise.setAddress2("테스트로 123");
        return franchise;
    }

    /**
     * 일반 가맹점 Franchise 생성
     */
    public static Franchise createNormalFranchise() {
        Franchise franchise = new Franchise();
        franchise.setFranchiseId(4);
        franchise.setFranchiseCode("G");
        franchise.setCenterName("테스트 가맹점");
        franchise.setName("가맹점대표");
        franchise.setRegistrationNumber("987-65-43210");
        franchise.setPhone("02-9876-5432");
        franchise.setAddress1("서울시 서초구");
        franchise.setAddress2("가맹로 456");
        return franchise;
    }
}
