package com.hanahearing.user.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.g9soft.digitalsignature.dto.FlexibleConsentData;
import com.g9soft.digitalsignature.service.NonRepudiationService;
import com.hanahearing.common.utils.RequestUtils;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.Terms;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserTermsAgreement;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.user.dto.TermsAgreeRequest;
import com.hanahearing.user.dto.TermsAgreementCheckRes;
import com.hanahearing.user.dto.TermsAgreementItem;
import com.hanahearing.user.mapper.TermsMapper;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class TermsService {

    private final TermsMapper termsMapper;
    private final FranchiseMapper franchiseMapper;
    private final ObjectMapper objectMapper;
    private final NonRepudiationService nonRepudiationService = new NonRepudiationService();

    // 약관 목록 조회
    @Transactional(readOnly = true)
    public List<Terms> findTerms() {
        return termsMapper.findAllTerms();
    }

    // 약관 동의 상태 확인
    @Transactional(readOnly = true)
    public TermsAgreementCheckRes checkTermsAgreement(User user) {
        // 1. 전체 약관 조회
        List<Terms> allTerms = termsMapper.findAllTerms();

        // 2. 사용자의 동의 기록 조회
        List<UserTermsAgreement> agreements = termsMapper.findUserTermsAgreements(user.getUserId());

        // 3. 동의 기록을 Map으로 변환 (termsId -> agreement)
        Map<Integer, UserTermsAgreement> agreementMap = agreements.stream()
                .collect(Collectors.toMap(UserTermsAgreement::getTermsId, a -> a));

        // 4. 각 약관별로 동의 상태 확인
        List<TermsAgreementItem> items = new ArrayList<>();
        boolean allMandatoryAgreed = true;

        for (Terms terms : allTerms) {
            UserTermsAgreement agreement = agreementMap.get(terms.getTermsId());

            if (agreement != null && terms.getVersion().equals(agreement.getTermsVersion())) {
                // 동의했고 버전도 일치
                items.add(TermsAgreementItem.agreed(terms.getTermsId()));
            } else {
                // 미동의 또는 버전 불일치
                items.add(TermsAgreementItem.notAgreed(
                        terms.getTermsId(),
                        terms.getTitle(),
                        terms.getContent(),
                        terms.getVersion(),
                        terms.getIsMandatory()
                ));

                if (Boolean.TRUE.equals(terms.getIsMandatory())) {
                    allMandatoryAgreed = false;
                }
            }
        }

        return TermsAgreementCheckRes.builder()
                .items(items)
                .allMandatoryAgreed(allMandatoryAgreed)
                .build();
    }

    // 약관 동의 (프론트엔드 전자서명)
    @Transactional
    public void agreeToTermsWithSignature(User user, Integer termsId, TermsAgreeRequest request, HttpServletRequest httpRequest) {
        // 1. 약관 존재 확인
        List<Terms> allTerms = termsMapper.findAllTerms();
        Terms terms = allTerms.stream()
                .filter(t -> t.getTermsId().equals(termsId))
                .findFirst()
                .orElseThrow(() -> new CommonException(ExceptionCode.NOT_FOUND_ENTITY));

        // 2. 이미 최신 버전에 동의했는지 확인
        List<UserTermsAgreement> existingAgreements = termsMapper.findUserTermsAgreements(user.getUserId());
        Optional<UserTermsAgreement> existingAgreement = existingAgreements.stream()
                .filter(a -> a.getTermsId().equals(termsId))
                .findFirst();

        if (existingAgreement.isPresent() &&
            terms.getVersion().equals(existingAgreement.get().getTermsVersion())) {
            // 이미 최신 버전에 동의함
            return;
        }

        // 3. 가맹점 정보 조회
        Integer franchiseId = null;
        String franchiseName = null;
        Franchise franchise = null;
        if (user.getFranchiseIds() != null && !user.getFranchiseIds().isEmpty()) {
            franchiseId = user.getFranchiseIds().get(0);
            franchise = franchiseMapper.getFranchiseDetail(franchiseId);
            if (franchise != null) {
                franchiseName = franchise.getCenterName();
            }
        }

        // 4. IP 검증 (서버에서 추출한 IP와 요청의 IP 비교)
        String serverIp = getClientIp(httpRequest);
        if (!serverIp.equals(request.getIp())) {
            log.warn("IP 불일치 - userId: {}, serverIp: {}, requestIp: {}", user.getUserId(), serverIp, request.getIp());
            throw new CommonException(ExceptionCode.INVALID_REQUEST);
        }

        // 5. User-Agent 검증 (500자 제한)
        String userAgent = request.getUserAgent();
        if (userAgent != null && userAgent.length() > 500) {
            userAgent = userAgent.substring(0, 500);
        }

        // 6. agreedAt 파싱
        LocalDateTime agreedAt = LocalDateTime.parse(request.getAgreedAt());

        // 7. 서명 검증을 위한 FlexibleConsentData 생성
        FlexibleConsentData consentData = FlexibleConsentData.builder()
                .accountId(user.getLoginId())
                .agreementText(request.getAgreementTextHash())
                .agreementTime(agreedAt)
                .build()
                .withIpAddress(request.getIp())
                .withUserAgent(userAgent);

        // 8. 서명 검증
        boolean isValid = nonRepudiationService.verifySimple(
                consentData,
                request.getSignature(),
                request.getPublicKey()
        );

        if (!isValid) {
            log.warn("전자서명 검증 실패 - userId: {}, termsId: {}", user.getUserId(), termsId);
            throw new CommonException(ExceptionCode.INVALID_REQUEST);
        }

        log.info("=== 프론트엔드 전자서명 검증 성공 ===");
        log.info("userId: {}, termsId: {}, hash: {}", user.getUserId(), termsId, request.getAgreementTextHash());

        // 9. 약관 동의 저장 (서명 정보 + IP/userAgent)
        UserTermsAgreement agreement = UserTermsAgreement.builder()
                .userId(user.getUserId())
                .termsId(termsId)
                .agreedAt(agreedAt)
                .sign(request.getSignature())
                .publicKey(request.getPublicKey())
                .agreementTextHash(request.getAgreementTextHash())
                .ip(request.getIp())
                .userAgent(userAgent)
                .termsVersion(terms.getVersion())
                .build();

        termsMapper.insertUserTermsAgreementSimple(agreement);
    }

    // 클라이언트 IP 주소 추출 (Public API용)
    public String extractClientIp(HttpServletRequest request) {
        return RequestUtils.extractClientIp(request);
    }

    // 클라이언트 IP 주소 추출 (Private)
    private String getClientIp(HttpServletRequest request) {
        return RequestUtils.extractClientIp(request);
    }

}
