package com.ctl.progress.dto;

import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 신고서(spec+line) 비교용 조회 행 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImportDeclarationCompareSource {

    private Long id;
    private String managementNo;
    private String lineNo;
    private String rowNo;
    /** 규격1(spec_1) — material_no 매칭 키 */
    private String materialNo;
    private String component1;
    private BigDecimal itemQuantity;
    private String itemQuantityUnit;
    private BigDecimal unitPrice;
    private BigDecimal amount;
    /** import_declaration_header.approval_date (수리일자, YYYYMMDD) */
    private String approvalDate;
    /** import_declaration_line.origin_country_code */
    private String originCountryCode;
    /** import_declaration_line.hs_code */
    private String hsCode;
}
