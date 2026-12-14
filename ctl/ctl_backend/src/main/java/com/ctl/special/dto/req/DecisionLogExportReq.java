package com.ctl.special.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DecisionLogExportReq {

    @Schema(description = "작성일 시작일 (created_at 기준)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "작성일 종료일 (created_at 기준)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "검색어 (내용, 관련 INV, 작성자명)", example = "INV-2026")
    private String searchKeyword;

    @Schema(description = """
            정렬 필드 (id, logId, content, inv, author, createdAt)
            """, example = "createdAt")
    private String sortBy;

    @Schema(description = "정렬 방향 (ASC, DESC)", example = "DESC")
    private String sortDirection;
}
