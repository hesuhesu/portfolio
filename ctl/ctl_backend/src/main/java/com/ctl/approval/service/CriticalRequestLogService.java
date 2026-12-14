package com.ctl.approval.service;

import com.ctl.approval.dto.req.CriticalRequestLogListReq;
import com.ctl.approval.dto.res.CriticalRequestLogListItemRes;
import com.ctl.approval.mapper.CriticalRequestLogMapper;
import com.ctl.approval.support.CriticalRequestLogListSearchColumns;
import com.ctl.approval.support.CriticalRequestLogListSortColumns;
import com.ctl.common.model.Member;
import com.ctl.common.model.MemberRole;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class CriticalRequestLogService {

    private final CriticalRequestLogMapper criticalRequestLogMapper;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public PageRes<CriticalRequestLogListItemRes> getCriticalRequestLogs(Member member, CriticalRequestLogListReq req) {
        CriticalRequestLogListReq listReq = req != null ? req : new CriticalRequestLogListReq();

        int page = Math.max(listReq.getPage(), 1);
        int size = listReq.getSize() > 0 ? listReq.getSize() : 20;

        Long requesterMemberId = isAdmin(member) ? null : member.getId();
        String searchKeyword = normalizeSearchKeyword(listReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(listReq.getSearchField(), CriticalRequestLogListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                listReq.getSortBy(),
                listReq.getSortDirection(),
                CriticalRequestLogListSortColumns.ALLOWED,
                CriticalRequestLogListSortColumns.DEFAULT_SORT_BY,
                CriticalRequestLogListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = criticalRequestLogMapper.countCriticalRequestLogs(
                listReq.getStartDate(),
                listReq.getEndDate(),
                searchKeyword,
                requesterMemberId,
                searchFields
        );

        List<CriticalRequestLogListItemRes> contents = criticalRequestLogMapper.findCriticalRequestLogs(
                listReq.getStartDate(),
                listReq.getEndDate(),
                searchKeyword,
                requesterMemberId,
                searchFields,
                orderBy,
                listReq.getOffset(),
                size
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    private boolean isAdmin(Member member) {
        return member.getRole() == MemberRole.ADMIN;
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }
}
