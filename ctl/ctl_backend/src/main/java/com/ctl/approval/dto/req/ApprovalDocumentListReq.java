package com.ctl.approval.dto.req;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

/**
 * 승인 문서 목록 조회 요청.
 * 대기·요청·승인 완료(WAITING, REQUEST, COMPLETE) 문서만 조회 대상이다.
 */
@Getter
@Setter
@Schema(description = """
        승인 문서 목록 조회 요청.
        sortBy 허용 값: id, isEmergency, billOfLandingNumber, degree,
        outOfRangeRuleCount, requestDate, status (기본 id DESC)
        """)
public class ApprovalDocumentListReq extends PageReq {

    public static final int DEFAULT_SIZE = 10;

    @Schema(description = "페이지 크기", example = "10", defaultValue = "10")
    private int size = DEFAULT_SIZE;

    @Schema(hidden = true)
    @Override
    public int getOffset() {
        return (Math.max(getPage(), 1) - 1) * getSize();
    }

    @Schema(description = "요청일 시작일 (request_date 기준)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "요청일 종료일 (request_date 기준)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "위험도 등급 (D0, D1, D2, D3). 미입력 시 전체 조회", example = "D3")
    private ProgressDegree degree;

    @Schema(description = "상태 (WAITING: 대기, REQUEST: 승인 요청, COMPLETE: 승인 완료). 미입력 시 전체 조회", example = "WAITING")
    private WorkProgressStatus status;

    @Schema(description = "검색어 (B/L No.)", example = "KRPUS2504")
    private String searchKeyword;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"billOfLandingNumber","value":"KRPUS"},{"key":"degree","value":"D3"}]
                    허용 key: id, isEmergency, invoiceNo, billOfLandingNumber, degree, requestDate, status
                    """,
            example = "[{\"key\":\"billOfLandingNumber\",\"value\":\"KRPUS2504\"}]"
    )
    private String searchField;
}
