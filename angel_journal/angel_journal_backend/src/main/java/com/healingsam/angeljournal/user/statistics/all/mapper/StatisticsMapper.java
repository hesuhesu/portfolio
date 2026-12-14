package com.healingsam.angeljournal.user.statistics.all.mapper;

import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankRes;
import com.healingsam.angeljournal.user.statistics.all.dto.row.*;
import java.util.Set;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 통계 조회 Mapper
 */
@Mapper
public interface StatisticsMapper {

    /**
     * 카테고리 목록 조회 (commcode.category='SC')
     *
     * @return 카테고리 목록 (categoryCode, categoryName)
     */
    List<SymptomCategoryRow> selectSymptomCategories();

    /**
     * 모든 카테고리의 증상 통계 일괄 조회 (성능 최적화용) selectSymptomStatistics 다중 호출 대신 이 메서드로 일괄 조회
     *
     * @param req 검색 요청 정보
     * @return 모든 증상별 통계 데이터 (year, month, gender, symptomOid, patientCount)
     */
    List<SymptomStatisticsRow> selectAllSymptomStatistics(@Param("req") Object req);

    List<SymptomDetailRankRes> selectSymptomDetailRank(String startDate, String endDate,
        int schoolOid, String schoolSub, List<String> symptomCategoryCode);
}
