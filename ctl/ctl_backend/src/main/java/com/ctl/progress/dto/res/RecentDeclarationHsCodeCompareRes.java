package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 파트마스터 HS CODE ↔ 신고서 세번 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RecentDeclarationHsCodeCompareRes {

    @Schema(description = "파트마스터 세번 (label='HS CODE', Part number = 규격1)")
    private String partMasterValue;

    @Schema(description = "신고서 세번 (import_declaration_line.hs_code)")
    private String declarationValue;

    @Schema(description = "완전 일치 여부 (trim, 대소문자 무시)")
    private boolean exactMatched;
}
