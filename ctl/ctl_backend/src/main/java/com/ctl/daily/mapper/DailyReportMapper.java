package com.ctl.daily.mapper;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.daily.dto.res.DailyReportListItemRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DailyReportMapper {

    String findMemberNameByMemberId(@Param("memberId") Long memberId);

    Long findMemberIdByEmail(@Param("email") String email);

    List<DailyReportData> findByDeliveryNoAndLineNos(@Param("rows") List<DailyReportData> rows);

    int countDailyReports(
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<DailyReportListItemRes> findDailyReports(
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size,
            @Param("orderBy") String orderBy
    );

    void insertDailyReportData(@Param("rows") List<DailyReportData> rows);

    void updateDailyReportData(DailyReportData row);
}
