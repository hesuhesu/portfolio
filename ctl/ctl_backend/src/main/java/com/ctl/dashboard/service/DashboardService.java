package com.ctl.dashboard.service;

import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.dashboard.dto.req.DashboardWorkListReq;
import com.ctl.dashboard.dto.res.DashboardSummaryRes;
import com.ctl.dashboard.dto.res.DashboardWorkListItemRes;
import com.ctl.dashboard.mapper.DashboardMapper;
import com.ctl.dashboard.support.DashboardWorkListSearchColumns;
import com.ctl.dashboard.support.DashboardWorkListSortColumns;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final DashboardMapper dashboardMapper;
    private final SearchFieldParser searchFieldParser;

    public DashboardSummaryRes getSummary() {
        return dashboardMapper.summarizeDashboard();
    }

    public PageRes<DashboardWorkListItemRes> getWorks(DashboardWorkListReq req) {
        DashboardWorkListReq listReq = req != null ? req : new DashboardWorkListReq();

        int page = listReq.getPage();
        int size = listReq.getSize();

        String billOfLandingNumber = normalizeBillOfLandingNumber(listReq.getBillOfLandingNumber());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(listReq.getSearchField(), DashboardWorkListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                listReq.getSortBy(),
                listReq.getSortDirection(),
                DashboardWorkListSortColumns.ALLOWED,
                DashboardWorkListSortColumns.DEFAULT_SORT_BY,
                DashboardWorkListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = dashboardMapper.countDashboardWorks(
                listReq.getDegree(),
                listReq.getStatus(),
                listReq.getIsEmergency(),
                listReq.getStartDate(),
                listReq.getEndDate(),
                billOfLandingNumber,
                searchFields
        );

        List<DashboardWorkListItemRes> contents = dashboardMapper.findDashboardWorks(
                listReq.getDegree(),
                listReq.getStatus(),
                listReq.getIsEmergency(),
                listReq.getStartDate(),
                listReq.getEndDate(),
                billOfLandingNumber,
                searchFields,
                listReq.getOffset(),
                size,
                orderBy
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    private static String normalizeBillOfLandingNumber(String billOfLandingNumber) {
        if (billOfLandingNumber == null || billOfLandingNumber.isBlank()) {
            return null;
        }
        return billOfLandingNumber.trim();
    }
}
