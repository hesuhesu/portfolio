package com.hanahearing.insurance.controller.req;

import com.hanahearing.domain.enums.InsuranceType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

import jakarta.validation.constraints.NotEmpty;

@Getter
@Setter
public class InsuranceFaxRequest {
    private Integer insuranceDocumentId;
    private Integer franchiseId;

    @NotEmpty(message = "최소 1개 이상의 파일이 필요합니다")
    private List<String> fileKeys;
    
    @Schema(description = "보험 타입", example = "ACCESSORY", allowableValues = {"ACCESSORY", "DEVICE"})
    private InsuranceType insuranceType = InsuranceType.ACCESSORY;  // 기본값으로 하위호환성 보장
}
