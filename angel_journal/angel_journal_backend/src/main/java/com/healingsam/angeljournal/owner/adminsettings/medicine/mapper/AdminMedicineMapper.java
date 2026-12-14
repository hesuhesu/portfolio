package com.healingsam.angeljournal.owner.adminsettings.medicine.mapper;

import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.req.AdminMedicineSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineTreatmentDto;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.MedicineUsageStudentCountRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AdminMedicineMapper {

    /**
     * 대상별 약품 투여 통계 조회
     *
     * @param request 검색 요청 조건
     * @param target 대상 (K, E, M, H, SPECIAL, TOCARE, W, C)
     * @return 약품 투여 기록 데이터 (환자OID, 성별, 학교급, 처치횟수)
     */
    List<AdminMedicineTreatmentDto> selectMedicineUsageByTarget(
        @Param("request") AdminMedicineSearchReq request,
        @Param("target") String target
    );

    /**
     * 약품 투여 기록이 있는 학교 수 조회
     *
     * @param request 검색 요청 조건
     * @return 학교 수
     */
    Integer selectSchoolCountByMedicineUsage(@Param("request") AdminMedicineSearchReq request);

    /**
     * 약품 투여 학생 수를 성별로 조회
     *
     * @param request 검색 요청 조건
     * @return 성별 학생 수 조회 결과
     */
    MedicineUsageStudentCountRes selectStudentCountByGenderForMedicine(@Param("request") AdminMedicineSearchReq request);
}
