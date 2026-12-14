package com.healingsam.angeljournal.user.statistics.event.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 행사 통계 검색 요청 DTO
 * 학교행사(memo1)와 보건행사(memo2)를 조회하기 위한 필터 정보
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventStatisticsSearchReq {

    @Schema(
        description = "학교 OID",
        example = "1",
        requiredMode = Schema.RequiredMode.AUTO
    )
    private Integer schoolOid;

    @Schema(
        description = "학교 구분 (E=초등, M=중등, H=고등, U=대학)",
        example = "E",
        allowableValues = {"E", "M", "H", "U"}
    )
    private String schoolSub;

    @NotBlank(message = "시작 날짜를 입력해주세요")
    @Pattern(
        regexp = "^\\d{8}$",
        message = "시작 날짜는 YYYYMMDD 형식이어야 합니다"
    )
    @Schema(
        description = "조회 시작 날짜 (YYYYMMDD 형식)",
        example = "20250301",
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String startDate;

    @NotBlank(message = "종료 날짜를 입력해주세요")
    @Pattern(
        regexp = "^\\d{8}$",
        message = "종료 날짜는 YYYYMMDD 형식이어야 합니다"
    )
    @Schema(
        description = "조회 종료 날짜 (YYYYMMDD 형식)",
        example = "20250331",
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String endDate;

    @Size(
        max = 100,
        message = "검색어는 100글자 이하여야 합니다"
    )
    @Schema(
        description = "검색 키워드 (학교행사 또는 보건행사에서 검색)",
        example = "졸업",
        requiredMode = Schema.RequiredMode.NOT_REQUIRED
    )
    private String keyword;
}
