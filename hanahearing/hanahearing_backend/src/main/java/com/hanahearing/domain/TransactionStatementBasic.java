package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class TransactionStatementBasic {
    @Schema(description = "거래 명세서 기본 정보 ID")
    private Long transactionStatementBasicId;

    @Schema(description = "사업자 번호")
    private String businessNumber;

    @Schema(description = "회사명")
    private String companyName;

    @Schema(description = "대표자명")
    private String representativeName;

    @Schema(description = "주소")
    private String companyAddress;

    @Schema(description = "업태")
    private String businessType;

    @Schema(description = "종목")
    private String businessItem;

    @Schema(description = "담당자명")
    private String managerName;

    @Schema(description = "연락처")
    private String connectNo;
}
