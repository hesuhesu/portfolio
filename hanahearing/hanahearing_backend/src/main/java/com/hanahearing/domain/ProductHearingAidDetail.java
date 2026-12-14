package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductHearingAidDetail {
    private Long productDetailId;
    private Long productId;
    private String standardName;
    private String productUnit;
    private String hearingAidOutput;
    private String hearingAidType;
    private String hearingAidTypeKor;
    private String battery;
    private String chargingType;
    private Integer warrantyPeriod;
    private String description;
    private String spec;
    private String manual;
    private String channel;

}
