package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 첨부파일 — `mo_ema_file` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 첨부파일")
public class EmaFile {

    @Schema(description = "EMA 첨부파일 ID")
    private Long emaFileId;

    @Schema(description = "EMA 회차 ID")
    private Long emaRoundId;

    @Schema(description = "파일 저장 키")
    private String fileKey;

    @Schema(description = "파일 URL 경로")
    private String fileUrl;

    @Schema(description = "원본 파일명")
    private String fileOrgName;

    @Schema(description = "파일 종류 (EMA_RECORD, EMA_COMMENT_RECORD)")
    private String fileType;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;
}
