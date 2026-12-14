package com.healingsam.angeljournal.user.commcode.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.user.commcode.dto.req.SolutionReq;
import com.healingsam.angeljournal.user.commcode.dto.res.CommcodeRes;
import com.healingsam.angeljournal.user.commcode.dto.res.SolutionRes;
import com.healingsam.angeljournal.user.commcode.dto.res.SolutionRes.CodeInfo;
import com.healingsam.angeljournal.user.commcode.enums.CommcodeCategory;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommcodeService {

    private final CommcodeMapper commcodeMapper;

    // 카테고리로 공통 코드 목록 조회
    public List<CommcodeRes> findAllByCategory(CommcodeCategory category) {

        return commcodeMapper.selectAllByCategory(category != null ? category.name() : null)
            .stream()
            .map(e -> CommcodeRes.builder().oid(e.getIdx()).category(e.getCategory())
                .catName(e.getCatName()).code(e.getCode())
                .codeValue(e.getCategory().equals("SC") ? Constant.SC_USED.get(e.getCode())
                    : e.getCodeValue()).build())
            .collect(
                Collectors.toList());
    }

    // 처치 목록 조회
    public List<SolutionRes> findSolutionList(SolutionReq request) {

        List<String> symptomNameList = Arrays.stream(request.getSymptomNameList().split(","))
            .toList();
        List<String> symptomCommcodeOidList = Arrays.stream(
            request.getSymptomCommcodeOidList().split(",")).toList();
        List<String> symptomBaseNameListParsed =
            request.getSymptomBaseNameList() == null || request.getSymptomBaseNameList().isBlank()
                ? Collections.emptyList()
                : Arrays.stream(request.getSymptomBaseNameList().split(",")).toList();
        List<String> symptomBaseOidList =
            request.getSymptomBaseOidList() == null || request.getSymptomBaseOidList().isBlank()
                ? Collections.emptyList()
                : Arrays.stream(request.getSymptomBaseOidList().split(",")).toList();

        request.setNameList(symptomNameList);
        request.setCommcodeOidList(symptomCommcodeOidList);
        request.setSymptomBaseOidParsedList(symptomBaseOidList);
        request.setSymptomBaseNameParsedList(symptomBaseNameListParsed);
        request.setSymptomBaseNameJson(
            symptomBaseNameListParsed.isEmpty()
                ? null
                : com.healingsam.angeljournal.common.utils.MapperUtils.toJSON(
                    symptomBaseNameListParsed));

        // 🚀 계통전체 매칭 디버깅 로그
//        log.info("🚀 맞춤처방 조회 시작");
//        log.info("   - 증상명: {}", symptomNameList);
//        log.info("   - 학교OID: {}", request.getSchoolOid());
//        log.info("   - 증상CommcodeOid: {}", symptomCommcodeOidList);

        // 🚀 디버깅 정보 수집
        this.performDebugging(request);

        List<SolutionRes> response = commcodeMapper.selectSolutionList(request);

        log.info("🚀 맞춤처방 조회 결과 - {}건 조회됨", response.size());
        if (!response.isEmpty()) {
            response.forEach(res -> {
//                log.info("   📋 맞춤처방: [{}] - [{}]", res.getCode(), res.getCodeValue());
                if (res.getCodeInfoList() != null && !res.getCodeInfoList().isEmpty()) {
                    res.getCodeInfoList().forEach(info ->
                        log.info("      └─ 세부: [{}] - [{}]", info.getCode(), info.getCodeValue())
                    );
                }
            });
        } else {
            log.warn("⚠️ 조회된 맞춤처방이 없습니다. 계통전체 매칭 확인 필요");
        }

        // 드레싱|병원이송|A 같은 문자열 분리
        for (SolutionRes solutionRes : response) {
            String[] codeSplit = solutionRes.getCode().split("\\|");
            String[] codeValueSplit = solutionRes.getCodeValue().split("\\|");

            int length = Math.min(codeSplit.length, codeValueSplit.length);
            for (int i = 0; i < length; i++) {
                solutionRes.getCodeInfoList().add(
                    CodeInfo.builder().code(codeSplit[i]).codeValue(codeValueSplit[i]).build());
            }
        }

        return response;
    }

    // 🚀 디버깅 로직을 별도 메서드로 분리
    private void performDebugging(SolutionReq request) {
        // 실제 등록된 계통전체 처방 확인
        List<String> registeredTreatments = new ArrayList<>();
        try {
            registeredTreatments = commcodeMapper.debugRegisteredCategoryTreatments(request);
            if (!registeredTreatments.isEmpty()) {
                log.info("📋 실제 등록된 계통전체 처방:");
                registeredTreatments.forEach(treatment -> log.info("   {}", treatment));
            } else {
                log.warn("⚠️ 등록된 계통전체 처방이 없습니다");
            }
        } catch (Exception e) {
            log.error("❌ 등록된 처방 확인 실패: {}", e.getMessage());
        }

        // 🚀 실제 매칭되는 처방 상세 확인
        try {
            List<String> matchedTreatments = commcodeMapper.debugMatchedTreatments(request);
            if (!matchedTreatments.isEmpty()) {
//                log.info("🎯 실제 매칭되는 처방들:");
                matchedTreatments.forEach(treatment -> log.info("   {}", treatment));
            } else {
                log.warn("⚠️ 매칭되는 처방이 없습니다");
            }
        } catch (Exception e) {
            log.error("❌ 매칭 처방 확인 실패: {}", e.getMessage());
        }

        // 계통전체 매칭 디버깅
        try {
            List<String> debugInfo = commcodeMapper.debugCategoryMatching(request);
            if (!debugInfo.isEmpty()) {
//                log.info("🔍 계통전체 매칭 디버깅 결과:");
                debugInfo.forEach(info -> log.info("   📍 {}", info));

                // 계통전체 처방명 생성 예시 로그
                final List<String> finalTreatments = registeredTreatments;
                debugInfo.forEach(info -> {
                    String[] parts = info.split(" -> ");
                    if (parts.length >= 2) {
                        String[] codeParts = parts[1].split("\\(");
                        if (codeParts.length >= 2) {
                            String categoryName = codeParts[1].replace(")", "");
                            log.info("   ➡️ 예상 계통전체 처방명 패턴1: {}계통전체", categoryName);
                            log.info("   ➡️ 예상 계통전체 처방명 패턴2: {}계계통전체", categoryName);

                            // 실제 매칭 여부 확인
                            boolean flexibleMatch = finalTreatments.stream()
                                .anyMatch(t -> t.contains(categoryName) &&
                                    (t.contains("계통전체") || t.contains("계계통전체")));

                            log.info("   🎯 유연한 매칭 결과: {}로 시작하는 계통전체 처방 {}",
                                categoryName, flexibleMatch ? "✅발견" : "❌없음");

                            // 구체적으로 어떤 처방이 매칭되는지 표시
                            finalTreatments.stream()
                                .filter(t -> t.contains(categoryName) &&
                                    (t.contains("계통전체") || t.contains("계계통전체")))
                                .forEach(t -> log.info("      └─ 매칭된 처방: {}", t));
                        }
                    }
                });
            } else {
                log.warn("⚠️ 계통전체 매칭: 선택된 증상에 해당하는 계통 정보가 없습니다");
                log.warn("   - 증상이 해당 학교에 등록되어 있는지 확인하세요");
                log.warn("   - symptom.symp_catecode와 commcode.code 매핑을 확인하세요");
            }
        } catch (Exception e) {
            log.error("❌ 계통전체 매칭 디버깅 실패: {}", e.getMessage());
            log.error("   - Collation 오류일 수 있습니다. 문자 집합을 확인하세요");
        }
    }
}
