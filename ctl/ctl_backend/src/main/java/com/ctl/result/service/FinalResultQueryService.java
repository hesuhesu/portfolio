package com.ctl.result.service;

import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.SortDirection;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.result.dto.req.FinalResultListReq;
import com.ctl.result.dto.res.FinalResultListItemRes;
import com.ctl.result.mapper.FinalResultQueryMapper;
import com.ctl.result.support.FinalResultListSearchColumns;
import com.ctl.result.support.FinalResultListSortColumns;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class FinalResultQueryService {

    private final FinalResultQueryMapper finalResultQueryMapper;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public PageRes<FinalResultListItemRes> getFinalResults(FinalResultListReq req) {
        FinalResultListReq pageReq = req != null ? req : new FinalResultListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;
        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(pageReq.getSearchField(), FinalResultListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                pageReq.getSortBy(),
                pageReq.getSortDirection(),
                FinalResultListSortColumns.ALLOWED,
                FinalResultListSortColumns.DEFAULT_SORT_BY,
                SortDirection.valueOf(FinalResultListSortColumns.DEFAULT_DIRECTION)
        );

        int totalCount = finalResultQueryMapper.countFinalResults(
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields
        );
        List<FinalResultListItemRes> contents = finalResultQueryMapper.findFinalResults(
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

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (!StringUtils.hasText(searchKeyword)) {
            return null;
        }
        return searchKeyword.trim();
    }
}
