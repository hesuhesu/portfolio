package com.healingsam.angeljournal.owner.adminsettings.room.mapper;

import com.healingsam.angeljournal.owner.adminsettings.room.dto.req.AdminRoomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomDiaryLogDto;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomSymptomCategoryRes;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.StudentCountByGenderRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AdminRoomMapper {

    /**
     * 모든 대상의 보건실 이용현황 통계를 단일 쿼리로 조회 (N+1 최적화)
     *
     * @param request 검색 요청 조건 (targets, startDate, endDate 등)
     * @return 모든 타겟의 DiaryLog 데이터 (각 행에 8개 Boolean 플래그 포함)
     *         - 각 행이 속한 Target 타입을 isK, isE, isM, isH, isSpecial, isToCare, isW, isC 플래그로 표시
     *         - 한 행이 여러 플래그를 가질 수 있음 (예: 특수교육 초등학생 → isE=true, isSpecial=true)
     */
    List<AdminRoomDiaryLogDto> selectRoomUsageDataForAllTargets(
        @Param("request") AdminRoomSearchReq request
    );


    /**
     * 증상 카테고리 목록 조회 (commcode SC 카테고리 전체)
     *
     * @return 증상 카테고리 리스트 (코드순 정렬)
     */
    List<AdminRoomSymptomCategoryRes> selectSymptomCategories();

    /**
     * 보건실 이용 기록이 있는 학교 수 조회
     *
     * @param request 검색 요청 조건
     * @return 학교 수
     */
    Integer selectSchoolCountByUsage(@Param("request") AdminRoomSearchReq request);

    /**
     * 보건실 이용 학생 수를 성별로 조회
     *
     * @param request 검색 요청 조건
     * @return 성별 학생 수 조회 결과
     */
    StudentCountByGenderRes selectStudentCountByGender(@Param("request") AdminRoomSearchReq request);
}
