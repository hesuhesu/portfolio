package com.ctl.result.dto.req;

import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(description = """
        최종 결과지 목록 조회 요청.
        sortBy 허용 값: id, invoiceNo, url, createdAt (기본 createdAt DESC)
        """)
public class FinalResultListReq extends PageReq {

    @Schema(description = "생성일 시작일 (final_result.created_at)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "생성일 종료일 (final_result.created_at)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "검색어 (Invoice No.)", example = "815835721")
    private String searchKeyword;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"invoiceNo","value":"815"},{"key":"url","value":"pdf"}]
                    허용 key: id, invoiceNo, url, createdAt
                    """,
            example = "[{\"key\":\"invoiceNo\",\"value\":\"815835721\"}]"
    )
    private String searchField;
}
