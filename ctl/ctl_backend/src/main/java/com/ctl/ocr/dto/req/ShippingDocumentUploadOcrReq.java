package com.ctl.ocr.dto.req;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ShippingDocumentUploadOcrReq {

    @Valid
    @JsonFormat(with = JsonFormat.Feature.ACCEPT_SINGLE_VALUE_AS_ARRAY)
    @Schema(description = """
            B/L OCR 결과 (blFile 업로드 시 필수, invoiceNo별 1건 이상). 단일 객체도 허용.
            동일 invoiceNo 중복 시 INVALID_PARAMETER.
            extract 응답 billOfLandingOcr → 이 필드로 매핑
            """)
    private List<BillOfLandingOcr> billOfLanding;

    @Valid
    @JsonFormat(with = JsonFormat.Feature.ACCEPT_SINGLE_VALUE_AS_ARRAY)
    @Schema(description = """
            Invoice(INV) OCR 결과 (invFile 또는 ipFile 업로드 시 필수, invoiceNo별 그룹).
            같은 invoiceNo 라인은 그룹으로 합쳐 shipping_documents 1행·헤더 1건으로 저장 (중복 invoiceNo 거부하지 않음).
            extract 응답 invoiceOcr → 이 필드로 매핑
            """)
    private List<InvoiceOcrRes> invoice;

    @Valid
    @JsonFormat(with = JsonFormat.Feature.ACCEPT_SINGLE_VALUE_AS_ARRAY)
    @Schema(description = """
            P/L OCR 결과 (plFile 업로드 시 필수, ipFile 업로드 시 선택, invoiceNo별 1건 이상). 단일 객체도 허용.
            동일 invoiceNo 중복 시 INVALID_PARAMETER.
            extract 응답 packingListOcr → 이 필드로 매핑
            """)
    private List<PackingListOcr> packingList;
}
