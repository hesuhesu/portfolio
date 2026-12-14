package com.healingsam.angeljournal.user.statistics.hospital.dto.row;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 병원 이송 통계 조회 결과 Row DTO
 * MyBatis selectHospitalTransferStatistics() 결과 매핑용
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HospitalTransferStatisticsRow {

    private Integer schoolOid;
    private String schoolSub;

    // 기준별 키/라벨 (기준에 따라 하나만 사용)
    private String gradeKey;
    private String gradeLabel;
    private String classKey;
    private String classLabel;
    private String monthKey;
    private String monthLabel;

    private String year;
    private String month;

    private String transferReasonCode;
    private String transferReasonName;

    private String gender;         // null이거나 'M', 'F'
    private Integer transferCount;

    private String flag;
}
