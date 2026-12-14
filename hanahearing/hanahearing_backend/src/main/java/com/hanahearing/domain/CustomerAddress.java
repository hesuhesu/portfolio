package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CustomerAddress {

    @Schema(description = "고객 주소 ID")
    private Long customerAddresssId;

    @Schema(description = "주소 유형 (home / office / guardian)")
    private String addressType;

    @Schema(description = "주소")
    private String address;

    @Schema(description = "주소")
    private String zipcode;

    @Schema(description = "대표 주소 여부")
    private Boolean defaultFlag;

    @Schema(description = "우편 수신 가능 여부")
    private Boolean mailReceivableFlag;
}
