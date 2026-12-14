package com.ctl.progress.service;

import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.declaration.prevalidation.DeclarationPrevalidationService;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.comparison.mapper.OriginDataComparisonMapper;
import com.ctl.progress.dto.WorkProgressListSearchCondition;
import com.ctl.progress.dto.req.WorkProgressListReq;
import com.ctl.progress.dto.res.WorkProgressDetailInfoRes;
import com.ctl.progress.dto.res.WorkProgressDetailRes;
import com.ctl.progress.dto.res.WorkProgressListItemRes;
import com.ctl.progress.dto.res.WorkProgressListRes;
import com.ctl.progress.dto.res.WorkProgressRuleDecisionItemRes;
import com.ctl.progress.dto.res.WorkProgressRuleDecisionRes;
import com.ctl.progress.dto.res.WorkProgressStatisticsRes;
import com.ctl.progress.mapper.WorkProgressMapper;
import com.ctl.progress.support.WorkProgressListSearchColumns;
import com.ctl.progress.support.WorkProgressListSortColumns;
import com.ctl.common.exception.CommonExceptions;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
public class WorkProgressService {

    private final WorkProgressMapper workProgressMapper;
    private final OriginDataComparisonMapper originDataComparisonMapper;
    private final OriginDataComparisonQueryService originDataComparisonQueryService;
    private final RecentImportDeclarationMatchService recentImportDeclarationMatchService;
    private final DeclarationPrevalidationService declarationPrevalidationService;
    private final SearchFieldParser searchFieldParser;

    // 업무 진행 현황 목록 조회 (필터·페이징·정렬)
    @Transactional(readOnly = true)
    public WorkProgressListRes getWorkProgresses(WorkProgressListReq req) {
        WorkProgressListReq listReq = req != null ? req : new WorkProgressListReq();

        int page = Math.max(listReq.getPage(), 1);
        int size = listReq.getSize() > 0 ? listReq.getSize() : WorkProgressListReq.DEFAULT_SIZE;
        listReq.setPage(page);
        listReq.setSize(size);

        WorkProgressListSearchCondition condition = resolveSearchCondition(listReq);

        int totalCount = workProgressMapper.countWorkProgresses(
                condition.getStartDate(),
                condition.getEndDate(),
                condition.getDegree(),
                condition.getStatus(),
                condition.getSearchKeyword(),
                condition.getSearchFields()
        );

        List<WorkProgressListItemRes> contents = workProgressMapper.findWorkProgresses(
                condition.getStartDate(),
                condition.getEndDate(),
                condition.getDegree(),
                condition.getStatus(),
                condition.getSearchKeyword(),
                condition.getSearchFields(),
                listReq.getOffset(),
                size,
                condition.getOrderBy()
        );

        // 통계: status 드롭다운만 제외. searchField·기간·등급·키워드는 목록과 동일 적용
        WorkProgressStatisticsRes statistics = workProgressMapper.summarizeWorkProgresses(
                condition.getStartDate(),
                condition.getEndDate(),
                condition.getDegree(),
                condition.getSearchKeyword(),
                condition.getSearchFields()
        );

        return WorkProgressListRes.of(
                PageRes.of(contents, page, size, totalCount),
                statistics
        );
    }

    /** 업무 진행 현황 상세 — 요약·Rule 판정·원본 데이터 비교 통합 조회 */
    @Transactional(readOnly = true)
    public WorkProgressDetailRes getDetail(Long progressStatusId) {
        WorkProgressDetailInfoRes info = workProgressMapper.findDetailInfoById(progressStatusId);
        if (info == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        ProgressCase progressCase = originDataComparisonMapper.findProgressCaseById(progressStatusId);
        Long companyId = progressCase != null ? progressCase.getCompanyId() : null;

        return WorkProgressDetailRes.builder()
                .info(info)
                .ruleDecisions(buildRuleDecisions(progressStatusId))
                .originDataComparisons(originDataComparisonQueryService.getComparisons(progressStatusId))
                .recentDeclarationMatches(
                        recentImportDeclarationMatchService.matchByInvoiceNo(info.getInvoiceNo(), companyId)
                )
                .declarationPrevalidation(declarationPrevalidationService.findByProgressStatusId(progressStatusId))
                .build();
    }

    /** 업무 진행 현황 상세 — Rule별 판정 결과 */
    @Transactional(readOnly = true)
    public WorkProgressRuleDecisionRes getRuleDecisions(Long progressStatusId) {
        if (!workProgressMapper.existsById(progressStatusId)) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return buildRuleDecisions(progressStatusId);
    }

    private WorkProgressRuleDecisionRes buildRuleDecisions(Long progressStatusId) {
        List<WorkProgressRuleDecisionItemRes> items =
                workProgressMapper.findRuleDecisionsByProgressStatusId(progressStatusId);

        return WorkProgressRuleDecisionRes.builder()
                .items(items)
                .build();
    }

    private WorkProgressListSearchCondition resolveSearchCondition(WorkProgressListReq req) {
        WorkProgressListReq listReq = req != null ? req : new WorkProgressListReq();
        return new WorkProgressListSearchCondition(
                listReq.getStartDate(),
                listReq.getEndDate(),
                listReq.getDegree(),
                listReq.getStatus(),
                normalizeSearchKeyword(listReq.getSearchKeyword()),
                searchFieldParser.resolve(listReq.getSearchField(), WorkProgressListSearchColumns.ALLOWED),
                PageSortResolver.resolveOrderBy(
                        listReq.getSortBy(),
                        listReq.getSortDirection(),
                        WorkProgressListSortColumns.ALLOWED,
                        WorkProgressListSortColumns.DEFAULT_SORT_BY,
                        WorkProgressListSortColumns.DEFAULT_DIRECTION
                )
        );
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }
}
