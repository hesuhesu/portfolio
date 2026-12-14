package com.ctl.declaration.prevalidation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 업무진행현황 상세 — 신고서 사전검증 결과 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeclarationPrevalidationRes {

    @Schema(description = "사전검증 id")
    private Long id;

    @Schema(description = "신고번호")
    private String declarationNo;

    @Schema(description = "Invoice No (성분1)")
    private String invoiceNo;

    @Schema(description = "전체 일치 여부")
    private boolean fullyMatched;

    @Schema(description = "검증 시각")
    private LocalDateTime createdAt;

    @Schema(description = "공통사항 필드 비교")
    private List<DeclarationPrevalidationFieldRes> commonFields;

    @Schema(description = "란 → 란행 계층")
    private List<DeclarationPrevalidationLineRes> lines;
}
