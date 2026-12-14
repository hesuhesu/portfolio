package com.healingsam.angeljournal.user.statistics.wait.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 대기 현황 조회 Request DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WaitStatusSearchReq {

    @Schema(description = "대상 학교 OID (필수)", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "학교 OID는 필수입니다.")
    private Integer schoolOid;

    @Schema(description = "시작 날짜 (yyyymmdd)", example = "20251101")
    @NotBlank(message = "시작 날짜는 필수입니다.")
    @Pattern(regexp = "^\\d{8}$", message = "시작 날짜는 yyyymmdd 형식이어야 합니다.")
    private String startDate;

    @Schema(description = "종료 날짜 (yyyymmdd)", example = "20251231")
    @NotBlank(message = "종료 날짜는 필수입니다.")
    @Pattern(regexp = "^\\d{8}$", message = "종료 날짜는 yyyymmdd 형식이어야 합니다.")
    private String endDate;
}
