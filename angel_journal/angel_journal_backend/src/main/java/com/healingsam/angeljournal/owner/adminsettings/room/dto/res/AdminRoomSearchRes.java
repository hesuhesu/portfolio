package com.healingsam.angeljournal.owner.adminsettings.room.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보건실 이용현황 통계 응답 (행 데이터)")
public class AdminRoomSearchRes {

    @Schema(description = "대상 구분 (유치원, 초등, 중등, 고등, 특수반, 교직원, 산업체)", example = "유치원")
    private String targetType;

    @Schema(description = "성별 (M=남, F=여, TOTAL=계)", example = "M")
    private String gender;

    @Schema(description = "증상별 건수 (키: 증상코드, 값: 건수)", example = "{\"A\": 5, \"B\": 3, ...}")
    private Map<String, Integer> symptomStats;

    @Schema(description = "계 (모든 증상과 병원이송의 합계)", example = "8")
    private Integer total;
}
