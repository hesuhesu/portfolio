package com.healingsam.angeljournal.owner.adminsettings.frequency.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 다빈도 약품현황 Mapper 반환용 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminFrequencyDiaryLogDto {

    /**
     * 약품명
     */
    private String drugName;

    /**
     * 성별 (M, F, null/U)
     */
    private String gender;

    /**
     * 사용 횟수
     */
    private Integer cnt;
}
