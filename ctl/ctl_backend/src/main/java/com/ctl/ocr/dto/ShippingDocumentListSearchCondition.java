package com.ctl.ocr.dto;

import com.ctl.common.search.ResolvedSearchField;
import com.ctl.ocr.support.ShippingDocumentType;
import java.util.List;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class ShippingDocumentListSearchCondition {

    private final ShippingDocumentType documentType;
    /** 컬럼별 AND 필터 (비어 있으면 미적용) */
    private final List<ResolvedSearchField> searchFields;
    private final String orderBy;
}
