package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 학교급별 처치 통계
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SchoolSubStatRes {

    @Schema(description = "횟수", example = "25")
    private Integer count;

    @Schema(description = "횟수대비% (소수점 1자리)", example = "8.3")
    private Double countPercent;

    @Schema(description = "방문대비% (소수점 1자리)", example = "20.8")
    private Double visitPercent;

    /**
     * 학교급별 통계 계산 (정적 팩토리 메서드)
     */
    public static SchoolSubStatRes of(int count, int totalCount, int visitorCount) {
        // 횟수대비% = (count / totalCount) * 100, 소수점 1자리
        double countPercent = (totalCount > 0)
                ? Math.round(((double) count / totalCount) * 1000.0) / 10.0
                : 0.0;

        // 방문대비% = (count / visitorCount) * 100, 소수점 1자리
        double visitPercent = (visitorCount > 0)
                ? Math.round(((double) count / visitorCount) * 1000.0) / 10.0
                : 0.0;

        return SchoolSubStatRes.builder()
                .count(count)
                .countPercent(countPercent)
                .visitPercent(visitPercent)
                .build();
    }
}
