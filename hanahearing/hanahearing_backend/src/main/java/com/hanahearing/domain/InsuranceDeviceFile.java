package com.hanahearing.domain;

import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * 의료보험 보청기 장치 청구에 필요한 파일 정보
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceDeviceFile {
    @Schema(description = "보험 문서 파일 ID")
    private Long insuranceDeviceFileId;

    @Schema(description = "보험 문서 ID")
    private Long insuranceDocumentId;

    @Schema(description = "파일 유형")
    private InsuranceDeviceFileType fileType;

    @Schema(description = "파일 키")
    private String fileKey;

    @Schema(description = "파일 URL")
    private String fileUrl;

    @Schema(description = "원본 파일명")
    private String fileOrgName;

    @Schema(description = "생성 일자")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일자")
    private LocalDateTime updatedAt;
}