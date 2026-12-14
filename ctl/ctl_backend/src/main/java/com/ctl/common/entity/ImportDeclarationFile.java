package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "import_declaration_file")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImportDeclarationFile {

    @Schema(description = "id")
    private Long id;

    @Schema(description = "업로드 원본 파일명")
    private String fileName;

    @Schema(description = "업로더 member_id")
    private Long uploadedBy;

    @Schema(description = "업로드 일시")
    private LocalDateTime uploadedAt;

    @Schema(description = "created_at")
    private LocalDateTime createdAt;

    @Schema(description = "updated_at")
    private LocalDateTime updatedAt;

}
