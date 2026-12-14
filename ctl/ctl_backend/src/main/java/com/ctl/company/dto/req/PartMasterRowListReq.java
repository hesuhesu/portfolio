package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PartMasterRowListReq {

    @Schema(description = "페이지 번호", example = "1", defaultValue = "1")
    private int page = 1;

    @Schema(description = "페이지 크기", example = "20", defaultValue = "20")
    private int size = 20;

    @Schema(description = "검색 키워드 (셀 값 부분 일치)", example = "MAT-001")
    private String searchKeyword;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"updatedAt","value":"2026"},{"key":"column-12","value":"MAT"}]
                    허용 key: updatedAt, column-{columnDefId}
                    """,
            example = "[{\"key\":\"column-12\",\"value\":\"MAT-001\"}]"
    )
    private String searchField;

    @Schema(hidden = true)
    public int getOffset() {
        return (page - 1) * size;
    }
}
