package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 보험 문서 출력 이력 도메인
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceDocumentPrintLog {
    
    private Long insuranceDocumentPrintLogId;
    private Integer insuranceDocumentId;
    private Long saleId;
    private DocumentType documentType;
    private LocalDateTime printedAt;
    private String printedBy;
    private String printerInfo;
    private LocalDateTime createdAt;
    
    public enum DocumentType {
        STANDARD_CONTRACT("표준계약서"),
        PAYMENT_CLAIM("지급청구서");
        
        private final String displayName;
        
        DocumentType(String displayName) {
            this.displayName = displayName;
        }
        
        public String getDisplayName() {
            return displayName;
        }
    }
}