package com.healingsam.angeljournal.user.diary.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailyReportRes {

    @Schema(description = "증상계통 이름")
    private String scName;

    @Schema(description = "일일 증상자 수")
    private Integer totalCount;
}
