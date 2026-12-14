package com.hanahearing.insurance.accessory.controller.res;

import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDetailRes.FileInfo;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 보험 보조기기 청구 문서 생성 결과 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class InsuranceAccessoryDocumentRes extends FileInfo{

    @Schema(description = "보험 문서 ID")
    private Long insuranceDocumentId;
}