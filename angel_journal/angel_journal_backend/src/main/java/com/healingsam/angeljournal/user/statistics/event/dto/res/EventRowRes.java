package com.healingsam.angeljournal.user.statistics.event.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 행사 통계 행 응답 DTO
 * 특정 날짜의 학교행사 및 보건행사 정보를 담음
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventRowRes {

    @Schema(
        description = "날짜 (YYYYMMDD)",
        example = "20250301"
    )
    private String date;

    @Schema(
        description = "학교행사 (memo1)",
        example = "졸업식"
    )
    private String schoolEvent;

    @Schema(
        description = "보건행사 (memo2)",
        example = "건강검진"
    )
    private String healthEvent;
}
