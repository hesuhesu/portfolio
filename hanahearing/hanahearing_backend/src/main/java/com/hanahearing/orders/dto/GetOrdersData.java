package com.hanahearing.orders.dto;

import com.hanahearing.domain.OrdersItem;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import static com.hanahearing.common.utils.StringProcessingUtils.getOrdersExplain;
import static com.hanahearing.common.utils.StringProcessingUtils.getOrdersItemExplainString;

@Data
public class GetOrdersData {
    @Schema(description = "주문 PK", example = "")
    private Long ordersId;

    @Schema(description = "주문번호", example = "")
    private String orderCode;


    @Schema(description = "주문", example = "")
    private LocalDate ordersAt;

    @Schema(description = "주문일자", example = "")
    private LocalDateTime createdAt;

    @Schema(description = "주문 상태 nordered(1)-주문완료 nstocked(2)-입고완료 ncanceled(3)-주문취소", example = "")
    private String status;

    @Schema(description = "주문상태상세", example = "")
    private String ordersStatusDetail;

    @Schema(description = "가맹점 PK", example = "")
    private Integer franchiseId;

    @Schema(description = "가맹점명", example = "")
    private String franchiseName;

    @Schema(description = "가맹점 전화번호", example = "")
    private String franchiseTel;

    @Schema(description = "담당자 유저 PK", example = "")
    private Integer managerId;

    @Schema(description = "담당자명", example = "")
    private String managerName;

    @Schema(description = "주문상품", example = "")
    private String ordersItemExplain;

    @Schema(description = "고객명 목록 (형식: A,B / A,B 외 1명)", example = "김철수, 이영희")
    private String customerNames;

    @Schema(description = "제조사 조회 시점 (제조사용)", example = "")
    private LocalDateTime viewedAt;

    public static void setStatusDetail(GetOrdersData getOrdersData){
        getOrdersData.setOrdersStatusDetail(getOrdersExplain(getOrdersData.getStatus()));
    }

    public static void setOrdersItemExplain(GetOrdersData getOrdersData, List<? extends OrdersItem> ordersItemList){
        getOrdersData.setOrdersStatusDetail(getOrdersExplain(getOrdersData.getStatus()));
        getOrdersData.setOrdersItemExplain(getOrdersItemExplainString(ordersItemList));
    }
}
