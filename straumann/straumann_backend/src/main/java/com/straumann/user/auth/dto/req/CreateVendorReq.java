package com.straumann.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateVendorReq {
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "거래처 명")
    private String name;
    @Schema(description = "대표자")
    private String representative;
    @Schema(description = "담당자 이름")
    private String personInChargeName;
    @Schema(description = "연락처")
    private String contact;
    @Schema(description = "메일 주소")
    private String uemail;
    @Schema(description = "담당 직원 sgrp")
    private String managerId;
    @Schema(description = "업태")
    private String typeOfIndustry;
    @Schema(description = "종목")
    private String typeOfBusiness;
    @Schema(description = "사업자 등록번호")
    private String bizNumber;
    @Schema(description = "주소(도, 특별시)")
    private String city;
    @Schema(description = "주소(시, 군 ,구)")
    private String street1;
    @Schema(description = "상세주소")
    private String street2;
}
