package com.healingsam.angeljournal.owner.adminsettings.useraggregate.mapper;

import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.req.AdminUserAggregateSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateDailyLogRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateRealtimeUserRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateRegionDataRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateStatSummaryRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Map;

/**
 * 관리자 접속자 집계 Mapper
 */
@Mapper
public interface AdminUserAggregateMapper {

    List<UserAggregateRegionDataRes> selectRegionStats2(@Param("request") AdminUserAggregateSearchReq request);

    /**
     * 지역별 접속 통계 조회 (테이블1)
     * - term에 따라 실시간/일별/월별/학년도별 조회
     * - useGender에 따라 성별 구분 여부 결정
     *
     * @param request 검색 조건
     * @return 지역별 접속 통계 목록
     */
    List<UserAggregateRegionDataRes> selectRegionStats(@Param("request") AdminUserAggregateSearchReq request);

    /**
     * 접속자 현황 요약 조회 (테이블2)
     * - 총 등록인원, 금일/전일/현재월/올해 접속자, 계
     *
     * @return 접속자 현황 요약
     */
    UserAggregateStatSummaryRes selectStatSummary();

    /**
     * 실시간 접속자 명단 조회 (테이블3)
     * - term='R'일 때만 호출
     * - member 테이블에서 현재 로그인 상태인 사용자 조회
     *
     * @return 실시간 접속자 명단
     */
    List<UserAggregateRealtimeUserRes> selectRealtimeUsers();

    /**
     * 일일 접속 집계 조회 (테이블4)
     * - 기간 내 일자별 접속자 수
     *
     * @param request 검색 조건
     * @return 일일 접속 집계 목록
     */
    List<UserAggregateDailyLogRes> selectDailyLogs(@Param("request") AdminUserAggregateSearchReq request);

    /**
     * 실시간 접속자 목록 조회 (성별 정보 처리용)
     * - 개별 사용자의 bang_1004_member_oid와 지역 정보 조회
     *
     * @param request 검색 조건
     * @return 실시간 접속자 목록
     */
    List<Map<String, Object>> selectRealtimeUserList(@Param("request") AdminUserAggregateSearchReq request);

    /**
     * g5_member 테이블에서 성별 정보 조회 (크로스 스키마 대응)
     * - bang_1004_member_oid 목록으로 성별 정보 조회
     *
     * @param memberOids bang_1004_member_oid 목록
     * @return 성별 정보 맵 (oid -> 성별)
     */
    List<Map<String, Object>> selectGenderInfoByOids(@Param("memberOids") List<Integer> memberOids);
}
