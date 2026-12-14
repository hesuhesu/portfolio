package com.hanahearing.insurance.device.controller.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsuranceDeviceDocumentRes {

    @Schema(description = "보험 보청기 장치 청구 ID")
    private Long insuranceDocumentId;

    @Schema(description = "보험 보청기 장치 파일 ID")
    private Long insuranceDeviceFileId;

    @Schema(description = "파일 키")
    private String fileKey;

    @Schema(description = "파일 URL")
    private String fileUrl;

    @Schema(description = "파일 원본명")
    private String fileOrgName;

    @Schema(description = "생성 일자")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일자")
    private LocalDateTime updatedAt;
}