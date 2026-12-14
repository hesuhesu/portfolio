package com.hanahearing.orders.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class FindOrdersData {
    @Schema(description = "PK", example = "")
    private Integer ordersId;

    @Schema(description = "index", example = "")
    private Integer Index;

    @Schema(description = "주문 고유 코드")
    private String orderCode;

    @Schema(description = "주문 상품 요약 (예: 보청기 A 외 2건)")
    private String orderProductSummary;

    @Schema(description = "지점명", example = "")
    private String centerName;

    @Schema(description = "가맹점 전화번호", example = "")
    private String franchiseTel;

    @Schema(description = "주문 일시(시분초 포함)", example = "")
    private LocalDateTime createdAt;

    @Schema(description = "주문 일시(날짜만)", example = "")
    private LocalDate ordersAt;


    @Schema(description = "담당자", example = "")
    private String managerName;

    @Schema(description = "주문 상태 nordered(1)-주문완료 nstocked(2)-입고완료 ncanceled(3)-주문취소", example = "")
    private String status;

    @Schema(description = "주문 상태 상세", example = "")
    private String ordersStatusDetail;

    @Schema(description = "고객명", example = "김철수, 이영희 외 1명")
    private String customerNames;

    @Schema(description = "주문처리 일시", example = "")
    private LocalDateTime checkedAt;

    @Schema(description = "주문처리자", example = "1")
    private Long checkedBy;

    @Schema(description = "주문처리자", example = "홍길동")
    private String checkedByName;

    @Schema(description = "주문 금액 총합")
    private Long purchaseTotalAmount;


    @Schema(description = "주문 수량 총합")
    private Long totalQuantity;

    @Schema(description = "처리된 상품 개수 (제조사용)", example = "2")
    private Integer processedCount;

    @Schema(description = "보류된 상품 개수 (제조사용)", example = "1")
    private Integer holdCount;

    @Schema(description = "취소된 상품 개수 (제조사용)", example = "0")
    private Integer canceledCount;

    @Schema(description = "미확인 상품 개수 (제조사용)", example = "3")
    private Integer unviewedCount;

    @Schema(description = "총 상품 개수 (제조사용)", example = "6")
    private Integer totalItemCount;

    @Schema(description = "제조사 처리 최종 일시 (주문 내 processed_at 최대값)")
    private LocalDateTime manufacturerCheckedAt;

    @Schema(description = "제조사 확인 계정명 (해당 주문에 processed_at 있는 제조사에 연결된 user name)")
    private String manufacturerCheckedByName;

}
