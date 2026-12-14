package com.ctl.company.mapper;

import com.ctl.common.entity.Rule;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.company.dto.res.RuleDetailRes;
import com.ctl.company.dto.res.RuleListItemRes;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CompanyRuleMapper {

    List<Rule> findApplicableRules(@Param("companyId") Long companyId);

    boolean existsCompanyById(@Param("companyId") Long companyId);

    int countRules(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<RuleListItemRes> findRules(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    Optional<RuleDetailRes> findRuleDetailById(@Param("rulePk") Long rulePk);

    Optional<Rule> findRuleById(@Param("rulePk") Long rulePk);

    boolean existsByRuleId(@Param("ruleId") String ruleId);

    boolean existsByRuleIdExcludingId(
            @Param("ruleId") String ruleId,
            @Param("rulePk") Long rulePk
    );

    void insertRule(Rule rule);

    int countCommonRules(
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<RuleListItemRes> findCommonRules(
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    Optional<RuleDetailRes> findCommonRuleDetailById(@Param("rulePk") Long rulePk);

    void updateRule(Rule rule);

    void updateRuleRiskWeight(Rule rule);

    void deleteRuleById(@Param("rulePk") Long rulePk);
}
