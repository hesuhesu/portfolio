package com.ctl.rule.service;

import com.ctl.common.entity.Rule;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.company.dto.req.RuleCreateReq;
import com.ctl.company.dto.req.RuleRiskWeightBatchUpdateReq;
import com.ctl.company.dto.req.RuleRiskWeightUpdateItemReq;
import com.ctl.company.dto.req.RuleUpdateReq;
import com.ctl.company.dto.res.RuleDetailRes;
import com.ctl.company.dto.res.RuleListItemRes;
import com.ctl.company.mapper.CompanyRuleMapper;
import com.ctl.company.support.RuleListSearchColumns;
import com.ctl.company.support.RuleListSortColumns;
import com.ctl.rule.dto.req.CommonRuleListReq;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.RULE_ID_DUPLICATE;
import static com.ctl.common.exception.enums.ExceptionEnum.STATE_NOT_ALLOWED;

@Service
@RequiredArgsConstructor
@Slf4j
public class RuleService {

    private final CompanyRuleMapper companyRuleMapper;
    private final SearchFieldParser searchFieldParser;

    /** 공통룰 목록 페이징 조회 */
    @Transactional(readOnly = true)
    public PageRes<RuleListItemRes> getCommonRules(CommonRuleListReq req) {
        CommonRuleListReq pageReq = req != null ? req : new CommonRuleListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;

        String searchKeyword = normalizeKeyword(pageReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(pageReq.getSearchField(), RuleListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                pageReq.getSortBy(),
                pageReq.getSortDirection(),
                RuleListSortColumns.ALLOWED,
                RuleListSortColumns.DEFAULT_SORT_BY,
                RuleListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = companyRuleMapper.countCommonRules(searchKeyword, searchFields);
        List<RuleListItemRes> contents = companyRuleMapper.findCommonRules(
                searchKeyword,
                searchFields,
                orderBy,
                (page - 1) * size,
                size
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    /** 공통룰 단일 등록 */
    @Transactional
    public RuleDetailRes createCommonRule(RuleCreateReq req) {
        String ruleId = req.getRuleId().trim();
        validateUniqueRuleId(ruleId, null);

        Long actorId = resolveCurrentMemberId();
        Rule rule = Rule.builder()
                .ruleId(ruleId)
                .condition(req.getCondition().trim())
                .riskScore(req.getRiskScore())
                .weight(req.getWeight())
                .detail(normalizeText(req.getDetail()))
                .purpose(normalizeText(req.getPurpose()))
                .companyId(null)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyRuleMapper.insertRule(rule);

        log.info("공통룰 등록 완료 - rulePk={}", rule.getId());
        return requireCommonRuleDetail(rule.getId());
    }

    /** 공통룰 단일 수정 */
    @Transactional
    public RuleDetailRes updateCommonRule(RuleUpdateReq req) {
        requireCommonRule(req.getId());

        String ruleId = req.getRuleId().trim();
        validateUniqueRuleId(ruleId, req.getId());

        Rule rule = Rule.builder()
                .id(req.getId())
                .ruleId(ruleId)
                .condition(req.getCondition().trim())
                .riskScore(req.getRiskScore())
                .weight(req.getWeight())
                .detail(normalizeText(req.getDetail()))
                .purpose(normalizeText(req.getPurpose()))
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyRuleMapper.updateRule(rule);

        log.info("공통룰 수정 완료 - rulePk={}", req.getId());
        return requireCommonRuleDetail(req.getId());
    }

    /** 공통룰 단일 삭제 */
    @Transactional
    public void deleteCommonRule(Long rulePk) {
        requireCommonRule(rulePk);
        companyRuleMapper.deleteRuleById(rulePk);
        log.info("공통룰 삭제 완료 - rulePk={}", rulePk);
    }

    /** 공통룰 Risk Score·가중치 일괄 수정 */
    @Transactional
    public void updateCommonRuleRiskWeights(RuleRiskWeightBatchUpdateReq req) {
        Long actorId = resolveCurrentMemberId();
        for (RuleRiskWeightUpdateItemReq item : req.getItems()) {
            requireCommonRule(item.getId());
            companyRuleMapper.updateRuleRiskWeight(Rule.builder()
                    .id(item.getId())
                    .riskScore(item.getRiskScore())
                    .weight(item.getWeight())
                    .updatedBy(actorId)
                    .build());
        }
        log.info("공통룰 Risk Score·가중치 일괄 수정 완료 - count={}", req.getItems().size());
    }

    private Rule requireCommonRule(Long rulePk) {
        Rule rule = companyRuleMapper.findRuleById(rulePk)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (rule.getCompanyId() != null) {
            log.warn("공통룰이 아닌 룰 접근 - rulePk={}", rulePk);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [공통룰만 처리할 수 있습니다.]");
        }
        return rule;
    }

    private RuleDetailRes requireCommonRuleDetail(Long rulePk) {
        return companyRuleMapper.findCommonRuleDetailById(rulePk)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));
    }

    private void validateUniqueRuleId(String ruleId, Long excludeRulePk) {
        boolean duplicated = excludeRulePk == null
                ? companyRuleMapper.existsByRuleId(ruleId)
                : companyRuleMapper.existsByRuleIdExcludingId(ruleId, excludeRulePk);

        if (duplicated) {
            log.warn("룰 ID 중복 - ruleId={}, excludeRulePk={}", ruleId, excludeRulePk);
            throw new CommonExceptions(RULE_ID_DUPLICATE);
        }
    }

    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member.getId();
        }
        return null;
    }

    private static String normalizeKeyword(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return null;
        }
        return keyword.trim();
    }

    private static String normalizeText(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }
}
