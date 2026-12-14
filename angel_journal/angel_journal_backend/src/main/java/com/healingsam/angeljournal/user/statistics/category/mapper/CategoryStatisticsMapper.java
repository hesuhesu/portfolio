package com.healingsam.angeljournal.user.statistics.category.mapper;

import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.category.dto.req.CategoryStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.category.dto.row.CategoryStatisticsRow;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Set;
import org.springframework.security.core.parameters.P;

/**
 * 증상 계통별 통계 Mapper
 */
@Mapper
public interface CategoryStatisticsMapper {

    /**
     * 증상 카테고리 목록 조회 (commcode.category='SC')
     */
    List<SymptomCategoryRow> selectSymptomCategories();

    /**
     * 통계 데이터 조회 (기준별 동적 SQL) - GRADE: 학년별 - CLASS: 반별 - MONTH: 월별
     *
     * @param req 검색 요청 DTO
     */
    List<CategoryStatisticsRow> selectStatistics(
        @Param("req") CategoryStatisticsSearchReq req
    );
}
