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
@Schema(description = "보건실 이용현황 합계 로우")
public class AdminRoomSummaryRes {

    @Schema(description = "성별 표시용 (빈 문자열 또는 '합계')", example = "")
    private String gender;

    @Schema(description = "증상별 합계 (키: 증상코드, 값: 합계)", example = "{\"A\": 15, \"B\": 10, ...}")
    private Map<String, Integer> totalStats;

    @Schema(description = "전체 합계", example = "100")
    private Integer total;
}
