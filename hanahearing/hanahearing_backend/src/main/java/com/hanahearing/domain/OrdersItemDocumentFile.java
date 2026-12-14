package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrdersItemDocumentFile {
    @Schema(description = "주문 아이템 문서 파일 ID")
    private Long ordersItemDocumentFileId;

    @Schema(description = "주문 상품ID")
    private Long ordersItemDocumentId;

    @Schema(description = "파일 키")
    private String fileKey;

    @Schema(description = "파일 URL")
    private String fileUrl;

    @Schema(description = "원본 파일명")
    private String fileOrgname;

    @Schema(description = "스캔파일 방향")
    private String earSide;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    public OrdersItemDocumentFile(Long ordersItemDocumentId, String fileKey, String fileUrl, String fileOrgname) {
        this.ordersItemDocumentId = ordersItemDocumentId;
        this.fileKey = fileKey;
        this.fileUrl = fileUrl;
        this.fileOrgname = fileOrgname;
    }
}
