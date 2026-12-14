package com.ctl.ocr.service;

import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.ocr.dto.ShippingDocumentListSearchCondition;
import com.ctl.ocr.dto.req.ShippingDocumentListReq;
import com.ctl.ocr.dto.res.ShippingDocumentListItemRes;
import com.ctl.ocr.mapper.ShippingDocumentMapper;
import com.ctl.ocr.support.ShippingDocumentListSearchColumns;
import com.ctl.ocr.support.ShippingDocumentListSortColumns;
import com.ctl.ocr.support.ShippingDocumentType;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ShippingDocumentListService {

    private final ShippingDocumentMapper shippingDocumentMapper;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public PageRes<ShippingDocumentListItemRes> getUploads(ShippingDocumentListReq req) {
        ShippingDocumentListReq listReq = req != null ? req : new ShippingDocumentListReq();
        ShippingDocumentListSearchCondition condition = resolveSearchCondition(listReq);

        String documentTypeFilter = condition.getDocumentType() != null
                ? condition.getDocumentType().name()
                : null;

        int totalCount = shippingDocumentMapper.countShippingDocuments(
                documentTypeFilter,
                condition.getSearchFields()
        );

        int page = listReq.getPage();
        int size = listReq.getSize();

        List<ShippingDocumentListItemRes> contents = shippingDocumentMapper.findShippingDocuments(
                documentTypeFilter,
                condition.getSearchFields(),
                listReq.getOffset(),
                size,
                condition.getOrderBy()
        );

        if (condition.getDocumentType() == ShippingDocumentType.IP) {
            contents.forEach(item -> item.setDocumentType(ShippingDocumentType.IP));
        }

        return PageRes.of(contents, page, size, totalCount);
    }

    private ShippingDocumentListSearchCondition resolveSearchCondition(ShippingDocumentListReq req) {
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(req.getSearchField(), ShippingDocumentListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                req.getSortBy(),
                req.getSortDirection(),
                ShippingDocumentListSortColumns.ALLOWED,
                ShippingDocumentListSortColumns.DEFAULT_SORT_BY,
                ShippingDocumentListSortColumns.DEFAULT_DIRECTION
        );

        return new ShippingDocumentListSearchCondition(req.getDocumentType(), searchFields, orderBy);
    }
}
