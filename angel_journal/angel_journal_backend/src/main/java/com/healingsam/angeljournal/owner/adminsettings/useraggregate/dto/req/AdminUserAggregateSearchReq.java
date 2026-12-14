package com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 관리자 접속자 집계 검색 요청 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "접속자 집계 검색 요청")
public class AdminUserAggregateSearchReq {

    @NotNull(message = "성별 구분 사용 여부를 선택해주세요.")
    @Schema(description = "성별 구분 사용 여부 (true: 성별 구분, false: 전체)", example = "true")
    private Boolean useGender;

    @NotBlank(message = "집계 기준을 선택해주세요.")
    @Pattern(regexp = "^(R|D|M|Y)$", message = "집계 기준은 R, D, M, Y 중 하나여야 합니다.")
    @Schema(description = "집계 기준 (R:실시간, D:일별, M:월별, Y:학년도별)", example = "D", allowableValues = {"R", "D", "M", "Y"})
    private String term;

    @NotBlank(message = "시작일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "시작일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "시작일 (YYYYMMDD)", example = "20240101")
    private String fromDate;

    @NotBlank(message = "종료일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "종료일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "종료일 (YYYYMMDD)", example = "20240131")
    private String toDate;
}
