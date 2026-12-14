package com.healingsam.angeljournal.user.statistics.category.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.enums.GenderRangeType;
import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.statistics.category.dto.req.CategoryStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.category.dto.req.SymptomFilterDto;
import com.healingsam.angeljournal.user.statistics.category.dto.res.CategoryStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.category.service.CategoryStatisticsService;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 증상 계통별 통계 Controller
 */
@RestController
@RequestMapping("/api/statistics/category")
@RequiredArgsConstructor
@Tag(name = "통계 - 증상 계통별", description = "증상 계통별 통계 조회 API")
@PreAuthorize("@authUtils.isSchoolMember()")
public class CategoryStatisticsController {

    private final CategoryStatisticsService service;
    private final AuthUtils authUtils;

    /**
     * 증상 계통별 통계 조회 학년별/반별/월별 기준으로 증상 계통별 통계를 조회합니다. 성별 구분, 학교/학교급 필터링을 지원합니다.
     */
    @GetMapping("/search")
    @Operation(
        summary = "증상 계통별 통계 조회",
        description = "학년/반/월별 기준으로 증상 계통별 통계를 조회합니다. " +
            "성별 구분, 학교 필터링, 기간 필터링을 지원합니다."
    )
    public ResponseEntity<DefaultRes.ApiResponse<CategoryStatisticsWrapperRes>> search(
        @AuthenticationPrincipal JwtAuthenticationFilter.AuthenticationObject ao,
        @ParameterObject @Valid CategoryStatisticsSearchReq req,
        HttpServletRequest request) {

        authUtils.isSchoolMemberBySchoolOid(req.getSchoolOid());

        CategoryStatisticsWrapperRes result = service.findStatistics(ao, req);
        return DefaultRes.build(result);
    }

    /**
     * selectedSymptoms[0][oid] 형태의 파라미터를 파싱하여 SymptomFilterDto 리스트로 변환
     */
    private List<SymptomFilterDto> parseSelectedSymptoms(HttpServletRequest request) {
        Map<Integer, SymptomFilterDto> symptomMap = new HashMap<>();
        Pattern pattern = Pattern.compile("selectedSymptoms\\[(\\d+)\\]\\[(.+)\\]");

        request.getParameterMap().forEach((key, values) -> {
            Matcher matcher = pattern.matcher(key);
            if (matcher.matches()) {
                int index = Integer.parseInt(matcher.group(1));
                String field = matcher.group(2);
                String value = values[0];

                SymptomFilterDto symptom = symptomMap.computeIfAbsent(index,
                    k -> SymptomFilterDto.builder().build());

                switch (field) {
                    case "oid":
                        symptom.setOid(Long.valueOf(value));
                        break;
                    case "commcodeOid":
                        symptom.setCommcodeOid(Integer.valueOf(value));
                        break;
                    case "schoolOid":
                        symptom.setSchoolOid(Integer.valueOf(value));
                        break;
                    case "symptomCategoryCode":
                        symptom.setSymptomCategoryCode(value);
                        break;
                    case "symptom":
                        symptom.setSymptom(value);
                        break;
                }

                symptomMap.put(index, symptom);
            }
        });

        return new ArrayList<>(symptomMap.values());
    }

    @Operation(summary = "질환(병명)별 집계 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        HttpServletRequest request, HttpServletResponse response,
        @ParameterObject @Valid CategoryStatisticsSearchReq req
    )
        throws IOException {

        authUtils.isSchoolMemberBySchoolOid(req.getSchoolOid());

        byte[] file = service.downloadExcel(req);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_질환별_집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
