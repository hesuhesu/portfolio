package com.healingsam.angeljournal.user.statistics.hospital.mapper;

import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.row.HospitalTransferStatisticsRow;
import com.healingsam.angeljournal.user.statistics.hospital.dto.row.TransferReasonRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

/**
 * 병원 이송 통계 Mapper
 */
@Mapper
public interface HospitalTransferStatisticsMapper {

    /**
     * 병원 이송 사유 카테고리 목록 조회
     */
    List<TransferReasonRow> selectTransferReasonCategories();

    /**
     * 병원 이송 통계 조회 (기준별 동적 SQL)
     *
     * @param request 조회 조건
     * @return 기준별 통계 행 목록
     */
    List<HospitalTransferStatisticsRow> selectHospitalTransferStatistics(
        HospitalTransferStatisticsSearchReq request);
}
