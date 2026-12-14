package com.ctl.ocr.dto.res;

import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ShippingDocumentUploadRes {

    @Schema(description = "B/L 업로드 결과 (invoiceNo별 shipping_documents, 생성 순서)")
    private List<ShippingDocumentUploadItemRes> billOfLanding;

    @Schema(description = "Invoice(INV) 업로드 결과 (invoiceNo별 shipping_documents, 생성 순서)")
    private List<ShippingDocumentUploadItemRes> invoice;

    @Schema(description = """
            Invoice+P/L 합본(IP) 업로드로 생성한 shipping_documents (생성 순서).
            INV 행 type=IP, packingList OCR이 있는 invoiceNo의 PL 행 type=PL.
            invoice OCR에 없고 packingList에만 있는 invoiceNo는 PL 행만 포함
            """)
    private List<ShippingDocumentUploadItemRes> invoicePl;

    @Schema(description = "P/L 업로드 결과 (invoiceNo별 shipping_documents, 생성 순서)")
    private List<ShippingDocumentUploadItemRes> packingList;

    @Schema(description = "업로드한 파일 part 수 (1~4). shipping_documents 건수가 아님 — 문서 건수는 각 배열 length 합")
    private int uploadedCount;

    @Schema(description = "이번 요청으로 생성한 shipping_documents 총 건수 (소프트삭제 제외)")
    private int documentCount;

    @Schema(description = "업로드 직후 AI 룰 검증 요약")
    private List<ShippingDocumentRuleEvaluationRes> ruleEvaluations;
}
