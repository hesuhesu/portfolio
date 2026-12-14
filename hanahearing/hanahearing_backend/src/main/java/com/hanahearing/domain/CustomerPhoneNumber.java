package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerPhoneNumber {

    @Schema(description = "고객 전화번호 ID")
    private Long customerPhoneNumberId;

    @Schema(description = "고객 ID")
    private Long customerId;

    @Schema(description = "전화번호 유형 (예: mobile, dad, mom 등)")
    private String phoneType;

    @Schema(description = "전화번호")
    private String number;

    @Schema(description = "대표 여부")
    private Boolean defaultFlag;

    private Integer franchiseId;
    private String franchiseTxt;

}
