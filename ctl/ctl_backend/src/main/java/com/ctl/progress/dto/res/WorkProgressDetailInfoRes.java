package com.ctl.progress.dto.res;

import com.ctl.common.entity.enums.ProgressDegree;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 업무 진행 현황 상세 — 상단 요약 정보 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressDetailInfoRes {

    @Schema(description = "관리 번호 (Invoice No.)")
    private String invoiceNo;

    @Schema(description = "B/L No.")
    private String billOfLandingNumber;

    @Schema(description = "수입자명")
    private String companyName;

    @Schema(description = "검증일시 (validation_datetime)")
    private LocalDateTime validationDatetime;

    @Schema(description = "등급 (D0, D1, D2, D3)")
    private ProgressDegree degree;
}
