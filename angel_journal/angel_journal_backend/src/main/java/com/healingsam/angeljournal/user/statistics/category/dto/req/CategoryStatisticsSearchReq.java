package com.healingsam.angeljournal.user.statistics.category.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.enums.GenderRangeType;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.ArrayList;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import org.hibernate.validator.constraints.Length;

/**
 * 증상 계통별 통계 검색 요청 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryStatisticsSearchReq {

    @Schema(description = "대상 학교 OID", example = "123", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "학교 OID는 필수입니다.")
    private Integer schoolOid;

    @Schema(description = "학교급 코드 (E=초, M=중, H=고, U=대, null이면 전체)", example = "E")
    private String schoolSub;

    @Schema(description = "성별 포함 여부 (true=남녀구분, false=전체만)", example = "true")
    private Boolean genderIncluded;

    @Schema(description = "집계 기준 (GRADE=학년별, CLASS=반별, MONTH=월별)", example = "GRADE", required = true)
    private AggregationBasis aggregationBasis;

    @Schema(description = "시작 날짜 (yyyymmdd)", example = "20240301", required = true)
    private String startDate;

    @Schema(description = "종료 날짜 (yyyymmdd)", example = "20241231", required = true)
    private String endDate;

//    @Schema(description = "선택된 증상 필터 목록 (프론트엔드에서 체크박스 선택한 증상들)")
//    private List<SymptomFilterDto> selectedSymptoms = new ArrayList<>();

    @Schema(description = "외부학생 포함 여부")
    private Boolean externalStudentIncluded = false;

    @Schema(description = "성별 필터")
    private GenderRangeType genderRange;

    @Schema(description = "증상계통 코드")
    private String symptomCategoryCode;

    @Schema(description = "선택한 병명 목록")
    private List<String> symptomList = new ArrayList<>();

}
