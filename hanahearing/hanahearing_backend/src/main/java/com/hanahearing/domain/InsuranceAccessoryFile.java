package com.hanahearing.domain;

import com.hanahearing.domain.enums.InsuranceFileType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 의료보험 청구에 필요한 파일 정보
 */
@Data
public class InsuranceAccessoryFile {
    
    @Schema(description = "보험 문서 파일 ID")
    private Long insuranceAccessoryFileId;
    
    @Schema(description = "보험 문서 ID")
    private Long insuranceDocumentId;
    
    @Schema(description = "파일 유형")
    private InsuranceFileType fileType;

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