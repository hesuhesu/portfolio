package com.healingsam.angeljournal.user.diary.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailyReportReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(hidden = true)
    private Integer diaryOid;

    @Schema(description = "조회 대상 일자(yyyy-MM-dd")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD, message = "조회 일자 형식은 yyyy-MM-dd 이어야 합니다.")
    private String date;

    @Schema(description = "교직원 포함 여부(기본값 true)")
    private Boolean hasWorker = true;
}
