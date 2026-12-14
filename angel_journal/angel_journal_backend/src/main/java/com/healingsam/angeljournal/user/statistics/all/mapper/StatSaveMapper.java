package com.healingsam.angeljournal.user.statistics.all.mapper;

import com.healingsam.angeljournal.user.domain.StatSave;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.all.dto.row.StatSaveAggregateRow;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 통계 수기입력 데이터 Mapper
 *
 * stat_save 테이블: 사용자가 수기로 입력한 통계 데이터 관리
 */
@Mapper
public interface StatSaveMapper {

    /**
     * 조건에 맞는 stat_save 데이터 조회
     *
     * @param schoolOid 학교 OID (null이면 전체)
     * @param startYearMonth 시작 년월 (YYYYMM)
     * @param endYearMonth 종료 년월 (YYYYMM)
     * @return 조건에 맞는 수기입력 데이터 목록
     */
    List<StatSave> selectByCondition(
        @Param("schoolOid") Integer schoolOid,
        @Param("startYearMonth") String startYearMonth,
        @Param("endYearMonth") String endYearMonth
    );

    /**
     * stat_save 데이터 Insert or Update (Upsert)
     *
     * @param statSave 저장할 데이터
     * @return 영향받은 행 개수
     */
    int insertOrUpdate(@Param("statSave") StatSave statSave);

    /**
     * 조건에 맞는 stat_save 데이터 삭제
     *
     * @param schoolOid 학교 OID (null이면 전체)
     * @param schoolSub 학교 구분 (K/E/M/H/U)
     * @param startYear 시작 년도 (YYYY)
     * @param startMonth 시작 월 (MM)
     * @param endYear 종료 년도 (YYYY)
     * @param endMonth 종료 월 (MM)
     * @param genderIncluded 성별 포함 여부 (true: 모든 성별, false: null만)
     * @return 삭제된 행 개수
     */
    int deleteByCondition(
        @Param("schoolOid") Integer schoolOid,
        @Param("schoolSub") String schoolSub,
        @Param("startYear") String startYear,
        @Param("startMonth") String startMonth,
        @Param("endYear") String endYear,
        @Param("endMonth") String endMonth,
        @Param("genderIncluded") Boolean genderIncluded
    );

    /**
     * request 조건에 따라 stat_save 데이터를 합산 조회
     *
     * schoolOid/schoolSub/genderIncluded 조건에 따라 SUM(stat_cnt)을 그룹핑하여 반환
     *
     * @param request 통계 조회 요청 (schoolOid, schoolSub, genderIncluded, startYearMonth, endYearMonth)
     * @return 조건별 합산 결과
     */
    List<StatSaveAggregateRow> selectAggregatedByCondition(StatisticsSearchReq request);
}
