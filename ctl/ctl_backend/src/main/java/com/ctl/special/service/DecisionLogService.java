package com.ctl.special.service;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.excel.ExcelExportRequest;
import com.ctl.common.excel.ExcelExporter;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.company.dto.res.DecisionLogDetailRes;
import com.ctl.company.support.DecisionLogListSortColumns;
import com.ctl.special.dto.req.DecisionLogExportReq;
import com.ctl.special.dto.req.DecisionLogListReq;
import com.ctl.special.dto.res.DecisionLogListItemRes;
import com.ctl.special.mapper.DecisionLogMapper;
import com.ctl.special.support.DecisionLogListExcelColumns;
import com.ctl.special.support.DecisionLogListSearchColumns;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
@Slf4j
public class DecisionLogService {

    private final DecisionLogMapper decisionLogMapper;
    private final ExcelExporter excelExporter;
    private final SearchFieldParser searchFieldParser;

    /** 판단로그 전체 목록 페이징 조회 (업체 필터 없음) */
    @Transactional(readOnly = true)
    public PageRes<DecisionLogListItemRes> getDecisionLogs(DecisionLogListReq req) {
        DecisionLogListReq pageReq = req != null ? req : new DecisionLogListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;
        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(pageReq.getSearchField(), DecisionLogListSearchColumns.ALLOWED);
        String orderBy = resolveOrderBy(pageReq.getSortBy(), pageReq.getSortDirection());

        int totalCount = decisionLogMapper.countDecisionLogs(
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields
        );
        List<DecisionLogListItemRes> contents = decisionLogMapper.findDecisionLogs(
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

    /** 판단로그 목록 엑셀 추출 (목록 조회와 동일 필터, 페이징 없음) */
    @Transactional(readOnly = true)
    public byte[] exportDecisionLogs(DecisionLogExportReq req) {
        DecisionLogExportReq exportReq = req != null ? req : new DecisionLogExportReq();
        String searchKeyword = normalizeSearchKeyword(exportReq.getSearchKeyword());
        String orderBy = resolveOrderBy(exportReq.getSortBy(), exportReq.getSortDirection());

        // 엑셀 export 는 기존 시그니처 유지 — searchField 미적용
        List<DecisionLogListItemRes> rows = decisionLogMapper.findAllDecisionLogs(
                exportReq.getStartDate(),
                exportReq.getEndDate(),
                searchKeyword,
                null,
                orderBy
        );

        return excelExporter.export(
                ExcelExportRequest.<DecisionLogListItemRes>builder()
                        .sheetName(DecisionLogListExcelColumns.SHEET_NAME)
                        .fileName(DecisionLogListExcelColumns.FILE_NAME)
                        .columns(DecisionLogListExcelColumns.columns())
                        .rows(rows)
                        .build()
        );
    }

    /** 판단로그 단일 상세 조회 */
    @Transactional(readOnly = true)
    public DecisionLogDetailRes getDecisionLogDetail(Long id) {
        return decisionLogMapper.findDecisionLogDetailById(id)
                .orElseThrow(() -> {
                    log.warn("판단로그 상세 조회 실패 - id={}", id);
                    return new CommonExceptions(DATA_NOT_FOUND);
                });
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }

    private static String resolveOrderBy(String sortBy, String sortDirection) {
        return PageSortResolver.resolveOrderBy(
                sortBy,
                sortDirection,
                DecisionLogListSortColumns.ALLOWED,
                DecisionLogListSortColumns.DEFAULT_SORT_BY,
                DecisionLogListSortColumns.DEFAULT_DIRECTION
        );
    }
}
