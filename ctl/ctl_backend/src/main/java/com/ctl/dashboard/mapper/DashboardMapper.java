package com.ctl.dashboard.mapper;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.dashboard.dto.res.DashboardSummaryRes;
import com.ctl.dashboard.dto.res.DashboardWorkListItemRes;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DashboardMapper {

    DashboardSummaryRes summarizeDashboard();

    int countDashboardWorks(
            @Param("degree") ProgressDegree degree,
            @Param("status") WorkProgressStatus status,
            @Param("isEmergency") Boolean isEmergency,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("billOfLandingNumber") String billOfLandingNumber,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<DashboardWorkListItemRes> findDashboardWorks(
            @Param("degree") ProgressDegree degree,
            @Param("status") WorkProgressStatus status,
            @Param("isEmergency") Boolean isEmergency,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("billOfLandingNumber") String billOfLandingNumber,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size,
            @Param("orderBy") String orderBy
    );
}
