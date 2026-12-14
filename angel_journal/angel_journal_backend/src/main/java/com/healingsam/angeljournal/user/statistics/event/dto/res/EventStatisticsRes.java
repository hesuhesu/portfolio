package com.healingsam.angeljournal.user.statistics.event.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 행사 통계 응답 DTO (Wrapper)
 * 조회된 모든 행사 정보를 담음
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventStatisticsRes {

    @Schema(
        description = "행사 목록 (날짜순 정렬)",
        example = "[{\"date\": \"20250301\", \"schoolEvent\": \"졸업식\", \"healthEvent\": \"건강검진\"}]"
    )
    private List<EventRowRes> events;
}
