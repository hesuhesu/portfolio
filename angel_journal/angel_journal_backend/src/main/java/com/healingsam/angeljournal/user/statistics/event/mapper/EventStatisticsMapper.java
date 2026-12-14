package com.healingsam.angeljournal.user.statistics.event.mapper;

import com.healingsam.angeljournal.user.statistics.event.dto.req.EventStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.event.dto.res.EventRowRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 행사 통계 MyBatis Mapper
 * 학교행사(memo1)와 보건행사(memo2) 데이터를 조회
 */
@Mapper
public interface EventStatisticsMapper {

    /**
     * 기간 내 행사 통계 조회
     *
     * @param req 검색 조건 (학교, 기간, 학교구분)
     * @return 조회된 행사 목록 (날짜순 정렬)
     */
    List<EventRowRes> selectEventStatistics(@Param("req") EventStatisticsSearchReq req);
}
