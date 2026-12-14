package com.ctl.company.service;

import com.ctl.common.entity.Rule;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.company.dto.req.RuleCreateReq;
import com.ctl.company.dto.req.RuleListReq;
import com.ctl.company.dto.req.RuleRiskWeightBatchUpdateReq;
import com.ctl.company.dto.req.RuleRiskWeightUpdateItemReq;
import com.ctl.company.dto.req.RuleUpdateReq;
import com.ctl.company.dto.res.RuleDetailRes;
import com.ctl.company.dto.res.RuleListItemRes;
import com.ctl.company.mapper.CompanyRuleMapper;
import com.ctl.company.support.RuleListSearchColumns;
import com.ctl.company.support.RuleListSortColumns;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.STATE_NOT_ALLOWED;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyRuleService {

    private final CompanyRuleMapper companyRuleMapper;
    private final SearchFieldParser searchFieldParser;

    /** 공통룰 + 업체룰 목록 조회(공통룰 우선) */
    @Transactional(readOnly = true)
    public PageRes<RuleListItemRes> getRules(Long companyId, RuleListReq req) {
        requireCompany(companyId);

        RuleListReq pageReq = req != null ? req : new RuleListReq();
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

        int totalCount = companyRuleMapper.countRules(
                companyId,
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields
        );
        List<RuleListItemRes> contents = companyRuleMapper.findRules(
                companyId,
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields,
                orderBy,
                (page - 1) * size,
                size
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    /** 룰 단일 상세 조회 */
    @Transactional(readOnly = true)
    public RuleDetailRes getRuleDetail(Long companyId, Long rulePk) {
        requireCompany(companyId);
        return requireRuleDetailInScope(companyId, rulePk);
    }

    /** 업체 전용 룰 단일 등록 */
    @Transactional
    public RuleDetailRes createRule(Long companyId, RuleCreateReq req) {
        requireCompany(companyId);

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
                .companyId(companyId)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyRuleMapper.insertRule(rule);

        log.info("룰 등록 완료 - rulePk={}, companyId={}", rule.getId(), companyId);
        return requireRuleDetailInScope(companyId, rule.getId());
    }

    /** 업체 전용 룰 단일 수정(공통룰 수정 불가) */
    @Transactional
    public RuleDetailRes updateRule(Long companyId, RuleUpdateReq req) {
        Rule existing = requireRuleInScope(companyId, req.getId());
        if (existing.getCompanyId() == null) {
            log.warn("공통룰 수정 시도 차단 - rulePk={}, companyId={}", req.getId(), companyId);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [공통룰은 수정할 수 없습니다.]");
        }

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

        log.info("룰 수정 완료 - rulePk={}, companyId={}", req.getId(), companyId);
        return requireRuleDetailInScope(companyId, req.getId());
    }

    /** 업체 전용 룰 단일 삭제(공통룰 삭제 불가) */
    @Transactional
    public void deleteRule(Long companyId, Long rulePk) {
        Rule existing = requireRuleInScope(companyId, rulePk);
        if (existing.getCompanyId() == null) {
            log.warn("공통룰 삭제 시도 차단 - rulePk={}, companyId={}", rulePk, companyId);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [공통룰은 삭제할 수 없습니다.]");
        }

        companyRuleMapper.deleteRuleById(rulePk);
        log.info("룰 삭제 완료 - rulePk={}, companyId={}", rulePk, companyId);
    }

    /** 업체 전용 룰 Risk Score·가중치 일괄 수정 */
    @Transactional
    public void updateRuleRiskWeights(Long companyId, RuleRiskWeightBatchUpdateReq req) {
        requireCompany(companyId);

        Long actorId = resolveCurrentMemberId();
        for (RuleRiskWeightUpdateItemReq item : req.getItems()) {
            Rule existing = requireCompanyOwnedRule(companyId, item.getId());
            companyRuleMapper.updateRuleRiskWeight(Rule.builder()
                    .id(existing.getId())
                    .riskScore(item.getRiskScore())
                    .weight(item.getWeight())
                    .updatedBy(actorId)
                    .build());
        }
        log.info("룰 Risk Score·가중치 일괄 수정 완료 - companyId={}, count={}",
                companyId, req.getItems().size());
    }

    private void requireCompany(Long companyId) {
        if (!companyRuleMapper.existsCompanyById(companyId)) {
            log.warn("업체 조회 실패 - companyId={}", companyId);
            throw new CommonExceptions(DATA_NOT_FOUND, " [업체]");
        }
    }

    /** 스코프(공통 + 해당 업체) 내 룰 조회 */
    private Rule requireRuleInScope(Long companyId, Long rulePk) {
        Rule rule = companyRuleMapper.findRuleById(rulePk)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (rule.getCompanyId() != null && !companyId.equals(rule.getCompanyId())) {
            log.warn("룰 스코프 불일치 - rulePk={}, companyId={}", rulePk, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        return rule;
    }

    /** 업체 소유 룰만 허용(공통룰 제외) */
    private Rule requireCompanyOwnedRule(Long companyId, Long rulePk) {
        Rule rule = requireRuleInScope(companyId, rulePk);
        if (rule.getCompanyId() == null) {
            log.warn("공통룰 Risk Score 수정 시도 차단 - rulePk={}, companyId={}", rulePk, companyId);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [공통룰은 수정할 수 없습니다.]");
        }
        return rule;
    }

    private RuleDetailRes requireRuleDetailInScope(Long companyId, Long rulePk) {
        RuleDetailRes detail = companyRuleMapper.findRuleDetailById(rulePk)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (!detail.isCommonRule()
                && (detail.getCompany() == null || !companyId.equals(detail.getCompany().getId()))) {
            log.warn("룰 상세 스코프 불일치 - rulePk={}, companyId={}", rulePk, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        return detail;
    }

    /** ruleId 전역 유니크 검증 */
    private void validateUniqueRuleId(String ruleId, Long excludeRulePk) {
        boolean duplicated = excludeRulePk == null
                ? companyRuleMapper.existsByRuleId(ruleId)
                : companyRuleMapper.existsByRuleIdExcludingId(ruleId, excludeRulePk);

        if (duplicated) {
            log.warn("룰 ID 중복 - ruleId={}, excludeRulePk={}", ruleId, excludeRulePk);
            throw new CommonExceptions(com.ctl.common.exception.enums.ExceptionEnum.RULE_ID_DUPLICATE);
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
