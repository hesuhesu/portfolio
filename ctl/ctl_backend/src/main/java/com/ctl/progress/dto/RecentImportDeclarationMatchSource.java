package com.ctl.progress.dto;

import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 최근 수입 신고 규격1 매칭용 조회 행 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecentImportDeclarationMatchSource {

    private Long id;
    private String managementNo;
    private String declarationNo;
    private String approvalDate;
    private String lineNo;
    private String rowNo;
    /** 규격1 (spec_1) */
    private String spec1;
    /** 신고서 단가 (import_declaration_spec.unit_price) */
    private BigDecimal unitPrice;
    /** 신고서 세번 (import_declaration_line.hs_code) */
    private String hsCode;
}
