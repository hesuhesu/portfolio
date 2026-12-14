package com.healingsam.angeljournal.user.statistics.hospital.dto.res;

import com.healingsam.angeljournal.user.statistics.hospital.dto.row.TransferReasonRow;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 병원 이송 통계 응답 Wrapper DTO
 *
 * categories: 이송 사유 목록
 * rows: 기준별 집계 행 (학년/반/월)
 * rowSummary: 성별 요약 행 (M/F/ALL)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HospitalTransferStatisticsWrapperRes {

    @Schema(description = "병원 이송 사유 카테고리 목록")
    private List<TransferReasonRow> categories;

    @Schema(description = "통계 테이블 행 (기준별 학년/반/월 집계)")
    private List<HospitalTransferRowRes> rows;

    @Schema(description = "성별 요약 행 (M:남자, F:여자, ALL:전체)")
    private List<HospitalTransferRowRes> rowSummary;
}
