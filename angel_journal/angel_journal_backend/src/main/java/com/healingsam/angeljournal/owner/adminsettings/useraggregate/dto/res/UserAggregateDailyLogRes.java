package com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 접속자 집계 - 일일 접속 집계 응답 DTO (테이블4)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "일일 접속 집계")
public class UserAggregateDailyLogRes {

    @Schema(description = "날짜 (YYYY.MM.DD)", example = "2024.01.15")
    private String date;

    @Schema(description = "접속자 수", example = "150")
    private Integer visitorCount;
}
