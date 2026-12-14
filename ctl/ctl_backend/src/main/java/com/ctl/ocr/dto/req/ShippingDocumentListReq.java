package com.ctl.ocr.dto.req;

import com.ctl.common.page.req.PageReq;
import com.ctl.ocr.support.ShippingDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShippingDocumentListReq extends PageReq {

    @Schema(description = "문서 종류 필터 (BL, INV, IP, PL)")
    private ShippingDocumentType documentType;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"fileName","value":"invoice"},{"key":"invoiceNo","value":"INV-2026"}]
                    허용 key: id, uploadedAt, documentType, fileName, invoiceNo, blNo, remainingRetentionDays
                    """,
            example = "[{\"key\":\"fileName\",\"value\":\"invoice\"}]"
    )
    private String searchField;
}
