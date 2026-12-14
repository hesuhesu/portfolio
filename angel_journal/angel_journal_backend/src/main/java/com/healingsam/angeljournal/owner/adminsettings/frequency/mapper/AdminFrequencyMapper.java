package com.healingsam.angeljournal.owner.adminsettings.frequency.mapper;

import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.AdminFrequencyDiaryLogDto;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.req.AdminFrequencySearchReq;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res.StudentCountByGenderRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 다빈도 약품현황 Mapper
 */
@Mapper
public interface AdminFrequencyMapper {

    /**
     * 대상별 약품 사용 현황 조회
     *
     * @param request 검색 조건
     * @param target  대상 (K, E, M, H)
     * @return 약품 사용 데이터
     */
    List<AdminFrequencyDiaryLogDto> selectMedicineUsageByTarget(
            @Param("request") AdminFrequencySearchReq request,
            @Param("target") String target
    );

    /**
     * 조건에 맞는 학교 수 조회
     *
     * @param request 검색 조건
     * @return 학교 수
     */
    Integer selectSchoolCountByUsage(@Param("request") AdminFrequencySearchReq request);

    /**
     * 조건에 맞는 성별 학생 수 조회
     *
     * @param request 검색 조건
     * @return 성별 학생 수
     */
    StudentCountByGenderRes selectStudentCountByGender(@Param("request") AdminFrequencySearchReq request);
}
