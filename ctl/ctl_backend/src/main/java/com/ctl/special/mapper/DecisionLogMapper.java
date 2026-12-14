package com.ctl.special.mapper;

import com.ctl.common.search.ResolvedSearchField;
import com.ctl.company.dto.res.DecisionLogDetailRes;
import com.ctl.special.dto.res.DecisionLogListItemRes;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DecisionLogMapper {

    int countDecisionLogs(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<DecisionLogListItemRes> findDecisionLogs(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    List<DecisionLogListItemRes> findAllDecisionLogs(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy
    );

    Optional<DecisionLogDetailRes> findDecisionLogDetailById(@Param("id") Long id);
}
