package com.healingsam.angeljournal.owner.adminsettings.treatment.mapper;

import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.req.AdminTreatmentSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.BasicTreatmentStatDto;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.MedicineInfoDto;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.MedicineStatDto;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.VisitorCountDto;
import com.healingsam.angeljournal.owner.adminsettings.treatment.enums.TreatmentCategoryType;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 관리자 기간별 처치 누적 집계 Mapper
 */
@Mapper
public interface AdminTreatmentMapper {

    /**
     * 학교급별 방문자수 조회
     */
    List<VisitorCountDto> selectVisitorsBySchoolSub(
            @Param("startDate") String startDate,
            @Param("endDate") String endDate
    );

    /**
     * 기본 처치 통계 조회
     */
    List<BasicTreatmentStatDto> selectBasicTreatmentStats(
            @Param("startDate") String startDate,
            @Param("endDate") String endDate
    );

    /**
     * 의약품 목록 조회
     */
    List<MedicineInfoDto> selectMedicineList(
            @Param("startDate") String startDate,
            @Param("endDate") String endDate,
            @Param("category") String category
    );

    /**
     * 의약품 처치 통계 조회
     */
    List<MedicineStatDto> selectMedicineStats(
            @Param("startDate") String startDate,
            @Param("endDate") String endDate,
            @Param("category") String category
    );
}
