package com.ctl.approval.dto.req;

import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(description = """
        팀장/본부장 결재자 승인 요청 로그 목록 조회 요청.
        sortBy 허용 값: id, requestDate, createdAt, invoiceNo, billOfLandingNumber,
        companyName, requesterName, approverName, isEmergency (기본 createdAt DESC)
        """)
public class CriticalRequestLogListReq extends PageReq {

    @Schema(description = "승인 요청일 시작일 (request_date 기준)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "승인 요청일 종료일 (request_date 기준)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "검색어 (invoice no, B/L no, 업체명, 요청자명, 결재자명)", example = "INV-2026")
    private String searchKeyword;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"invoiceNo","value":"INV"},{"key":"requesterName","value":"홍"}]
                    허용 key: id, invoiceNo, billOfLandingNumber, companyName, requesterName,
                    approverName, approverPositionName, approverDepartmentName, requestDate,
                    isEmergency, createdAt
                    """,
            example = "[{\"key\":\"invoiceNo\",\"value\":\"INV-2026\"}]"
    )
    private String searchField;

    @Schema(hidden = true)
    @Override
    public int getOffset() {
        int page = Math.max(getPage(), 1);
        int size = getSize() > 0 ? getSize() : 20;
        return (page - 1) * size;
    }
}
