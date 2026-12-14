package com.hanahearing.user.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.g9soft.digitalsignature.dto.FlexibleConsentData;
import com.g9soft.digitalsignature.service.NonRepudiationService;
import com.hanahearing.authentication.service.AuthenticationService;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserTermsAgreement;
import com.hanahearing.user.mapper.TermsMapper;
import com.hanahearing.user.mapper.UserMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("local")
class TermsServiceTest {

    @Autowired
    private TermsMapper termsMapper;

    @Autowired
    private UserMapper userMapper;

    @Test
    @DisplayName("DB에서 조회한 sign과 publicKey로 검증 (IP/userAgent 포함)")
    void testVerifyStoredSignature() {
        // ===== 여기에 테스트할 userId만 입력하세요 =====
        int userId = 133; // 테스트할 사용자 ID
        // ==========================================

        // Given - DB에서 데이터 조회
        List<UserTermsAgreement> agreements = termsMapper.findUserTermsAgreements(userId);

        assertThat(agreements)
                .as("사용자의 약관 동의 기록이 있어야 함")
                .isNotEmpty();

        // 서명이 있는 첫 번째 데이터 사용
        UserTermsAgreement agreement = agreements.stream()
                .filter(a -> a.getSign() != null && a.getPublicKey() != null && a.getAgreementTextHash() != null)
                .findFirst()
                .orElseThrow(() -> new AssertionError("서명된 약관 동의 데이터가 없습니다"));

        // User 정보 조회 (loginId 필요)
        User user = userMapper.getUserInfo(userId);

        System.out.println("========================================");
        System.out.println("테스트 데이터 정보:");
        System.out.println("userId: " + agreement.getUserId());
        System.out.println("termsId: " + agreement.getTermsId());
        System.out.println("loginId: " + user.getLoginId());
        System.out.println("agreedAt: " + agreement.getAgreedAt());
        System.out.println("agreementTextHash: " + agreement.getAgreementTextHash());
        System.out.println("ip: " + agreement.getIp());
        System.out.println("userAgent: " + agreement.getUserAgent());
        System.out.println("========================================");

        // When - FlexibleConsentData 생성 및 검증
        NonRepudiationService service = new NonRepudiationService();

        // DB에 저장된 IP/userAgent 사용
        FlexibleConsentData consentData = FlexibleConsentData.builder()
                .accountId(user.getLoginId())
                .agreementText(agreement.getAgreementTextHash())
                .agreementTime(agreement.getAgreedAt())
                .build()
                .withIpAddress(agreement.getIp())
                .withUserAgent(agreement.getUserAgent());

        boolean isValid = service.verifySimple(
                consentData,
                agreement.getSign(),
                agreement.getPublicKey()
        );

        // Then - 상세 디버그 정보 출력
        System.out.println("========================================");
        System.out.println("검증 데이터:");
        System.out.println("  accountId: " + user.getLoginId());
        System.out.println("  agreementText (hash): " + agreement.getAgreementTextHash());
        System.out.println("  agreementTime: " + agreement.getAgreedAt());
        System.out.println("  ipAddress: " + agreement.getIp());
        System.out.println("  userAgent: " + agreement.getUserAgent());
        System.out.println("========================================");
        System.out.println("서명 정보:");
        System.out.println("  서명 길이: " + agreement.getSign().length());
        System.out.println("  공개키 길이: " + agreement.getPublicKey().length());
        System.out.println("  서명 앞 50자: " + agreement.getSign().substring(0, Math.min(50, agreement.getSign().length())));
        System.out.println("========================================");
        System.out.println("검증 결과: " + (isValid ? "✅ 성공" : "❌ 실패"));
        System.out.println("========================================");

        assertThat(isValid)
                .as("저장된 서명이 공개키로 검증 가능해야 함")
                .isTrue();
    }

}
