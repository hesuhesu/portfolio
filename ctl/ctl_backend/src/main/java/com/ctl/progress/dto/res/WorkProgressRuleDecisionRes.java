package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressRuleDecisionRes {

    @Schema(description = "Rule별 판정 결과 목록 (정렬은 클라이언트)")
    private List<WorkProgressRuleDecisionItemRes> items;
}
