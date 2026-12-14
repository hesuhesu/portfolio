package com.hanahearing.account.deposit.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import java.util.Arrays;
import java.util.List;

@Data
@Schema(description = "예치금 결제 요청")
public class DepositSpendRequest {
    @Schema(description = "가맹점 ID")
    private Integer franchiseId;
    @Schema(description = "사용 금액")
    private Long amount;
    @Schema(description = "사용자명")
    private Integer userId;
    @Schema(description = "참조 테이블명", example = "orders, postpaid")
    private String refTableName;
    @Schema(description = "참조 ID")
    private List<Long> refTablePk;
    @Schema(description = "세금계산서 발행 여부")
    private String taxInvoiceIssued;

    /**
     * 주문 결제용 예치금 차감 요청 생성
     */
    public static DepositSpendRequest forOrder(Long franchiseId, Long amount, Long userId, Long ordersId, boolean issueTaxInvoice) {
        DepositSpendRequest request = new DepositSpendRequest();
        request.setFranchiseId(franchiseId.intValue());
        request.setAmount(amount);
        request.setUserId(userId.intValue());
        request.setRefTableName("orders");
        request.setRefTablePk(Arrays.asList(ordersId));
        request.setTaxInvoiceIssued(issueTaxInvoice ? "Y" : "N");
        return request;
    }

    /**
     * 후입금 결제용 예치금 차감 요청 생성
     */
    public static DepositSpendRequest forPostpaid(Integer franchiseId, Long amount, Long userId,
        List<Long> hqInvoiceIds) {
        DepositSpendRequest request = new DepositSpendRequest();
        request.setFranchiseId(franchiseId);
        request.setAmount(amount);
        request.setUserId(userId.intValue());
        request.setRefTableName("postpaid");
        request.setRefTablePk(hqInvoiceIds);
        request.setTaxInvoiceIssued("Y");
        return request;
    }
}
