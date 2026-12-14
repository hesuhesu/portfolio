package com.ctl.daily.dto.req;

import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DailyReportListReq extends PageReq {

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"deliveryNo","value":"8158"},{"key":"coo","value":"KR"}]
                    허용 key: deliveryNo, lineNo, orderNo, materialNo, description, qty, uom,
                    unitPrice, extendedPrice, coo, hts2000, trackNumber
                    """,
            example = "[{\"key\":\"deliveryNo\",\"value\":\"815864458\"}]"
    )
    private String searchField;

    @Schema(description = "전체 컬럼 OR 검색 키워드 (부분 일치)", example = "815864458")
    private String searchKeyword;
}
