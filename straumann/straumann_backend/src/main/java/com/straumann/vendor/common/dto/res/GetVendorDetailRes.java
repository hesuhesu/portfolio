package com.straumann.vendor.common.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetVendorDetailRes {
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "거래처 사업자등록번호")
    private String bizNumber;
    @Schema(description = "거래처 상호명")
    private String name;
    @Schema(description = "주소(도, 특별시)")
    private String city;
    @Schema(description = "주소(시,군,구)")
    private String street1;
    @Schema(description = "주소(상세주소)")
    private String street2;
    @Schema(description = "업태")
    private String typeOfIndustry;
    @Schema(description = "종목")
    private String typeOfBusiness;
    @Schema(description = "대표자")
    private String representative;
}
