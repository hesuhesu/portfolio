package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommonFiles {
    @Schema(description = "파일 key", example = "")
    @NotEmpty
    private String fileKey;

    @Schema(description = "파일 url", example = "")
    @NotEmpty
    private String fileUrl;

    @Schema(description = "원본 파일명", example = "")
    @NotEmpty
    private String fileOrgName;
}