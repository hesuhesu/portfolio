package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "증상별 Top 10 조회 - 특정 학교급 + 특정 카테고리")
public class AdminSymptomTop10ByTargetCategoryReq implements DateOrderable {

    @NotBlank(message = "학교급(targetType)을 입력해주세요.")
    @Schema(description = "학교급 (K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자)", example = "E", requiredMode = Schema.RequiredMode.REQUIRED)
    private String targetType;

    @NotBlank(message = "증상 카테고리 코드(sympCatcode)를 입력해주세요.")
    @Schema(description = "증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타)", example = "A", requiredMode = Schema.RequiredMode.REQUIRED)
    private String sympCatcode;

    @NotBlank(message = "시작일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "시작일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "시작일 (YYYYMMDD)", example = "20160101", requiredMode = Schema.RequiredMode.REQUIRED)
    private String startDate;

    @NotBlank(message = "종료일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "종료일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "종료일 (YYYYMMDD)", example = "20251231", requiredMode = Schema.RequiredMode.REQUIRED)
    private String endDate;

    @Schema(description = "지역명 (전체: ALL 또는 null, 특정 지역: '서울특별시', '경기도' 등)", example = "ALL")
    private String region;

    @Schema(description = "지역명 키워드 검색 (예: '서울', '경기' 등)", example = "서울")
    private String regionKeyword;

    @Schema(description = "성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시)", example = "false")
    private Boolean useGender;

    /**
     * 날짜 순서 자동 정렬
     */
    public void setDateOrder() {
        if (startDate != null && endDate != null && startDate.compareTo(endDate) > 0) {
            String temp = startDate;
            startDate = endDate;
            endDate = temp;
        }
    }
}
