package com.ctl.approval.mapper;

import com.ctl.approval.dto.res.CriticalRequestLogListItemRes;
import com.ctl.common.entity.CriticalRequestLog;
import com.ctl.common.search.ResolvedSearchField;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CriticalRequestLogMapper {

    void insertCriticalRequestLog(CriticalRequestLog criticalRequestLog);

    int countCriticalRequestLogs(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("requesterMemberId") Long requesterMemberId,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<CriticalRequestLogListItemRes> findCriticalRequestLogs(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("requesterMemberId") Long requesterMemberId,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );
}
