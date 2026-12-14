package com.ctl.progress.dto.req;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(description = """
        업무 진행 현황 목록 조회 요청.
        정렬은 sortBy·sortDirection 한 쌍으로 단일 컬럼만 적용됩니다.
        sortBy 허용 값: id(No.), invoiceNo, billOfLandingNumber, companyName,
        riskScore, degree, status, validationDatetime (기본 id DESC)
        """)
public class WorkProgressListReq extends PageReq {

    public static final int DEFAULT_SIZE = 10;

    @Schema(description = "페이지 크기", example = "10", defaultValue = "10")
    private int size = DEFAULT_SIZE;

    @Schema(hidden = true)
    @Override
    public int getOffset() {
        return (Math.max(getPage(), 1) - 1) * getSize();
    }

    @Schema(description = "검증일 시작일 (validation_datetime 기준)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "검증일 종료일 (validation_datetime 기준)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "위험도 등급 (D0, D1, D2, D3). 미입력 시 전체 조회", example = "D3")
    private ProgressDegree degree;

    @Schema(description = "상태 (REQUEST, WAITING, COMPLETE, AUTO). 미입력 시 전체 조회", example = "WAITING")
    private WorkProgressStatus status;

    @Schema(description = "검색어 (Invoice No., 수입자명)", example = "INV-2026")
    private String searchKeyword;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"invoiceNo","value":"INV-2026"},{"key":"degree","value":"D3"}]
                    허용 key: id, invoiceNo, billOfLandingNumber, companyName, riskScore,
                    degree, status, isEmergency, validationDatetime
                    """,
            example = "[{\"key\":\"invoiceNo\",\"value\":\"INV-2026\"}]"
    )
    private String searchField;
}
