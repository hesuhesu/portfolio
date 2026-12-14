package com.ctl.dashboard.dto.req;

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
        대시보드 진행중인 업무 목록 조회 요청.
        sortBy 허용 값: id, degree, status, billOfLandingNumber, reviewNeededCount,
        isEmergency, uploaderName, riskScore, validationDatetime (기본 validationDatetime DESC)
        """)
public class DashboardWorkListReq extends PageReq {

    @Schema(description = "위험도 등급 (D0, D1, D2, D3). 미입력 시 전체 조회", example = "D2")
    private ProgressDegree degree;

    @Schema(description = "상태 (REQUEST, WAITING, COMPLETE, AUTO). 미입력 시 전체 조회", example = "WAITING")
    private WorkProgressStatus status;

    @Schema(description = "긴급 여부 (true: 긴급, false: 비긴급). 미입력 시 전체 조회")
    private Boolean isEmergency;

    @Schema(description = "검증일 시작일 (validation_datetime 기준)", example = "2026-01-01")
    private LocalDate startDate;

    @Schema(description = "검증일 종료일 (validation_datetime 기준)", example = "2026-12-31")
    private LocalDate endDate;

    @Schema(description = "B/L No. (부분 일치 검색)", example = "KRPUS2504")
    private String billOfLandingNumber;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"billOfLandingNumber","value":"KRPUS"},{"key":"degree","value":"D3"}]
                    허용 key: id, degree, status, billOfLandingNumber, reviewNeededCount,
                    isEmergency, uploaderName, riskScore, validationDatetime
                    """,
            example = "[{\"key\":\"billOfLandingNumber\",\"value\":\"KRPUS2504\"}]"
    )
    private String searchField;
}
