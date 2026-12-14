package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DecisionLogListReq {

    @Schema(description = "작성일 시작일 (created_at 기준)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "작성일 종료일 (created_at 기준)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "검색어 (내용, 관련 INV, 작성자명)", example = "INV-2026")
    private String searchKeyword;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"inv","value":"INV-2026"},{"key":"author","value":"홍"}]
                    허용 key: id, logId, content, inv, author, createdAt
                    """,
            example = "[{\"key\":\"inv\",\"value\":\"INV-2026\"}]"
    )
    private String searchField;

    @Schema(description = "페이지 번호", example = "1", defaultValue = "1")
    private int page = 1;

    @Schema(description = "페이지 크기", example = "20", defaultValue = "20")
    private int size = 20;

    @Schema(description = """
            정렬 필드 (id, logId: 판단로그 ID, content: 내용, inv: 관련 INV,
            author: 작성자, createdAt: 작성일자)
            """, example = "createdAt")
    private String sortBy;

    @Schema(description = "정렬 방향 (ASC, DESC)", example = "DESC")
    private String sortDirection;

    @Schema(hidden = true)
    public int getOffset() {
        return (page - 1) * size;
    }
}
