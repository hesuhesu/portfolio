package com.ctl.company.mapper;

import com.ctl.common.entity.DecisionLog;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.company.dto.res.DecisionLogDetailRes;
import com.ctl.company.dto.res.DecisionLogListItemRes;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CompanyDecisionLogMapper {

    boolean existsCompanyById(@Param("companyId") Long companyId);

    int countDecisionLogs(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<DecisionLogListItemRes> findDecisionLogs(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    List<DecisionLogListItemRes> findAllDecisionLogs(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy
    );

    Optional<DecisionLogDetailRes> findDecisionLogDetailById(@Param("decisionLogId") Long decisionLogId);

    Optional<DecisionLog> findDecisionLogById(@Param("decisionLogId") Long decisionLogId);

    boolean existsByLogIdAndCompanyId(
            @Param("logId") String logId,
            @Param("companyId") Long companyId
    );

    boolean existsByLogIdAndCompanyIdExcludingId(
            @Param("logId") String logId,
            @Param("companyId") Long companyId,
            @Param("decisionLogId") Long decisionLogId
    );

    void insertDecisionLog(DecisionLog decisionLog);

    void updateDecisionLog(DecisionLog decisionLog);

    void deleteDecisionLogById(@Param("decisionLogId") Long decisionLogId);
}
