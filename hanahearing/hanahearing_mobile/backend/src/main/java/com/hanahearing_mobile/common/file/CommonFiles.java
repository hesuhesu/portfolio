package com.hanahearing_mobile.common.file;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 공통 파일 메타정보 도메인 — 각 도메인 파일 테이블의 공통 구조 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommonFiles {

    @Schema(description = "파일 key")
    @NotEmpty
    private String fileKey;

    @Schema(description = "파일 URL 경로")
    @NotEmpty
    private String fileUrl;

    @Schema(description = "원본 파일명")
    @NotEmpty
    private String fileOrgName;
}
