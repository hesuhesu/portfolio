package com.ctl.progress.mapper;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.progress.dto.res.WorkProgressDetailInfoRes;
import com.ctl.progress.dto.res.WorkProgressListItemRes;
import com.ctl.progress.dto.res.WorkProgressRuleDecisionItemRes;
import com.ctl.progress.dto.res.WorkProgressStatisticsRes;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface WorkProgressMapper {

    int countWorkProgresses(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("degree") ProgressDegree degree,
            @Param("status") WorkProgressStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<WorkProgressListItemRes> findWorkProgresses(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("degree") ProgressDegree degree,
            @Param("status") WorkProgressStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size,
            @Param("orderBy") String orderBy
    );

    WorkProgressStatisticsRes summarizeWorkProgresses(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("degree") ProgressDegree degree,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    boolean existsById(@Param("id") Long id);

    WorkProgressDetailInfoRes findDetailInfoById(@Param("id") Long id);

    List<WorkProgressRuleDecisionItemRes> findRuleDecisionsByProgressStatusId(
            @Param("progressStatusId") Long progressStatusId
    );
}
