package com.ctl.ocr.support;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ShippingDocumentType {

    BL("B/L"),
    INV("Invoice"),
    IP("Invoice+P/L"), // 파일 접미사·OCR 전용 (DB shipping_documents.type 에는 저장하지 않음)
    PL("Packing List");

    private final String label;

    /** DB shipping_documents.type 에 저장 가능한 값인지 */
    public boolean isStoredInDatabase() {
        return this != IP;
    }

    /** 파일 저장소 하위 폴더명 (bl / inv / pl) */
    public String storageFolder() {
        return switch (this) {
            case BL -> "bl";
            case INV -> "inv";
            case PL -> "pl";
            case IP -> throw new IllegalArgumentException("IP는 storageFolder를 직접 사용할 수 없습니다");
        };
    }
}
