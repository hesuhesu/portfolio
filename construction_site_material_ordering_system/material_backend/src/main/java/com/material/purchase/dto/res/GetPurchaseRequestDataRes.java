package com.material.purchase.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetPurchaseRequestDataRes {
    @Schema(description = "구매 요청 pk")
    private Long purchaseId;
    @Schema(description = "요청일자")
    private LocalDate requestDate;
    @Schema(description = "납기일자")
    private LocalDate dueDate;
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "카테고리2")
    private String category2;
    @Schema(description = "카테고리3")
    private String category3;
    @Schema(description = "품목")
    private String product;
    @Schema(description = "품명")
    private String productName;
    @Schema(description = "수량")
    private String quantity;
    @Schema(description = "단위")
    private String unit;
    @Schema(description = "금액")
    private String amount;
    @Schema(description = "요청팀")
    private String requestTeam;
    @Schema(description = "요청자")
    private String requester;
    @Schema(description = "상태")
    private String status;
    @Schema(description = "관련 현장 pk")
    private Long siteId;
    @Schema(description = "자재PK")
    private Long materialId;
    @Schema(description = "자재구분ID / 1: 주자재, 2: 소모자재, 기타, 3: 신규")
    private Long materialTypeId;
    @Schema(description = "지급구분ID / 1: 지급, 2: 미지급, 3: 미지정(신규)")
    private Long supplyTypeId;
    @Schema(description = "초기수량")
    private Long initialQty;
    @Schema(description = "(구매요청+지급요청의 지급완료수량+요청상태인수량)")
    private Long totalQty;
    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;
    @Schema(description = "업데이트 일시")
    private LocalDateTime updatedAt;
    @Schema(description = "재질, 규격")
    private String spec;
    @Schema(description = "스펙1")
    private String specDetail1;
    @Schema(description = "스펙2")
    private String specDetail2;
    @Schema(description = "스펙3")
    private String specDetail3;
    @Schema(description = "사이즈")
    private String size;
    @Schema(description = "단가")
    private String unitPrice;
    @Schema(description = "거래처")
    private String vendors;
    @Schema(description = "처리자")
    private String manager;
    @Schema(description = "최근이력")
    private LocalDate lastHistoryDate;
    @Schema(description = "기타메모")
    private String description;
}
