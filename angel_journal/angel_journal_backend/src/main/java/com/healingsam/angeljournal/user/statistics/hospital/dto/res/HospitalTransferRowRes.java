package com.healingsam.angeljournal.user.statistics.hospital.dto.res;

import com.healingsam.angeljournal.user.statistics.common.dto.res.BaseStatisticsRowRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 병원 이송 통계 행 DTO
 *
 * BaseStatisticsRowRes<Integer>를 상속하여 동적 컬럼 구조를 지원합니다.
 * @JsonAnyGetter를 사용하여 counts 맵을 JSON에 펼침
 * Example JSON: {"rowKey": "1", "rowLabel": "1학년", "total": 25, "G": 25}
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class HospitalTransferRowRes extends BaseStatisticsRowRes<Integer> {

    @Schema(description = "집계 기준별 행 키 설명 (학년: '1', 반: '1-1', 월: '2024-03')")
    private String description;
}
