package com.healingsam.angeljournal.user.statistics.grade.mapper;

import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.grade.dto.req.GradeClassStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.grade.dto.row.GradeClassStatisticsRow;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 학년/반/월별 통계 Mapper
 *
 * 기준(aggregationBasis)에 따라 동적으로 다른 쿼리를 실행합니다.
 */
@Mapper
public interface GradeClassStatisticsMapper {

    /**
     * 증상 카테고리 목록 조회
     *
     * @return 증상 카테고리 목록
     */
    List<SymptomCategoryRow> selectSymptomCategories();

    /**
     * 학년/반/월별 통계 조회 (실시간 집계)
     *
     * 기준(aggregationBasis)에 따라 다른 SQL이 생성됩니다:
     * - GRADE: 학년별로 집계
     * - CLASS: 반별로 집계
     * - MONTH: 월별로 집계
     *
     * @param req 검색 조건
     * @return 통계 행 목록
     */
    List<GradeClassStatisticsRow> selectGradeClassStatistics(
        GradeClassStatisticsSearchReq req);

    List<GradeClassStatisticsRow> selectStatistic(
        GradeClassStatisticsSearchReq req);
}
