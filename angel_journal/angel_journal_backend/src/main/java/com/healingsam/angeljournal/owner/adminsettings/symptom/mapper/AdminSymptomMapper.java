package com.healingsam.angeljournal.owner.adminsettings.symptom.mapper;

import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.AdminSymptomDiaryLogDto;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByRegionReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByTargetCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTop10Res;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomUsageStudentCountRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AdminSymptomMapper {

    /**
     * 대상별(학교급별) 증상 통계 조회
     *
     * @param request 검색 조건
     * @param target  대상 (K, E, M, H, SPECIAL, TOCARE, W, C)
     * @return 증상 집계 원본 데이터
     */
    List<AdminSymptomDiaryLogDto> selectSymptomUsageByTarget(
            @Param("request") AdminSymptomSearchReq request,
            @Param("target") String target
    );

    /**
     * 지역별 증상 통계 조회
     *
     * @param request 검색 조건
     * @return 증상 집계 원본 데이터 (지역 포함)
     */
    List<AdminSymptomDiaryLogDto> selectSymptomUsageByRegion(
            @Param("request") AdminSymptomSearchReq request
    );

    /**
     * 증상 기록이 있는 학교 수 조회
     *
     * @param request 검색 조건
     * @return 학교 수
     */
    Integer selectSchoolCountBySymptomUsage(
            @Param("request") AdminSymptomSearchReq request
    );

    /**
     * 증상 기록이 있는 학생 수 (성별)
     *
     * @param request 검색 조건
     * @return 남학생 수, 여학생 수
     */
    SymptomUsageStudentCountRes selectStudentCountByGenderForSymptom(
            @Param("request") AdminSymptomSearchReq request
    );

    /**
     * 특정 학교급 + 특정 카테고리 내 상세 증상 Top 10 조회
     *
     * @param request 검색 조건
     * @return 상세 증상 Top 10 (횟수만 포함, 비율은 Service에서 계산)
     */
    List<AdminSymptomTop10Res> selectTop10ByTargetCategory(
            @Param("request") AdminSymptomTop10ByTargetCategoryReq request
    );

    /**
     * 전체 학교급 + 특정 카테고리 내 상세 증상 Top 10 조회
     *
     * @param request 검색 조건
     * @return 상세 증상 Top 10 (횟수만 포함, 비율은 Service에서 계산)
     */
    List<AdminSymptomTop10Res> selectTop10ByCategory(
            @Param("request") AdminSymptomTop10ByCategoryReq request
    );

    /**
     * 특정 지역 내 상세 증상 Top 10 조회
     *
     * @param request 검색 조건
     * @return 상세 증상 Top 10 (횟수만 포함, 비율은 Service에서 계산)
     */
    List<AdminSymptomTop10Res> selectTop10ByRegion(
            @Param("request") AdminSymptomTop10ByRegionReq request
    );
}
