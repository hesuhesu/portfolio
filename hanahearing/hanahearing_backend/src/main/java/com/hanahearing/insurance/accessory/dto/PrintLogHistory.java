package com.hanahearing.insurance.accessory.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 보험 보조기기 청구 문서 출력 로그 이력 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PrintLogHistory {

    @Schema(description = "출력 로그 ID")
    private Long printLogId;

    @Schema(description = "보험 문서 ID")
    private Long insuranceDocumentId;

    @Schema(description = "문서 타입")
    private String documentType;

    @Schema(description = "출력 일시")
    private LocalDateTime printedAt;

    @Schema(description = "출력한 사용자 ID")
    private Long userId;

    @Schema(description = "출력한 사용자명")
    private String userName;

    @Schema(description = "출력한 가맹점 ID")
    private Long franchiseId;

    @Schema(description = "출력한 가맹점명")
    private String franchiseName;
}