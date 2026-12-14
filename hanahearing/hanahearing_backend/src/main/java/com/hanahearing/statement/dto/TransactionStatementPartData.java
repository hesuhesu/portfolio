package com.hanahearing.statement.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

import static com.hanahearing.common.utils.CalculateUtils.calculateSupplyAmount;
import static com.hanahearing.common.utils.CalculateUtils.calculateTaxAmount;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionStatementPartData {
    @Schema(description = "거래 명세서 ID")
    private Long transactionStatementId;

    @Schema(description = "NO(인덱스)")
    private Integer No;

    @Schema(description = "주문 상품 ID")
    private Integer ordersItemId;

    @Schema(description = "상품 ID")
    private Integer productId;

    @Schema(description = "품목명")
    private String productName;

    // NOTE : 규격은 삭제

    @Schema(description = "수량")
    private Integer quantity;

    @Schema(description = "단 가")
    private Long purchaseUnitPrice;

    @Schema(description = "제품 카테고리 ID, 보청기는 세액0, 보청기 이외의 상품은 10% 세액")
    private Integer categoryId;

    @Schema(description = "카테고리명")
    private String categoryName;

    @Schema(description = "총 구매 가격")
    private Long purchaseTotalPrice;

    @Schema(description = "공급가액")
    private Long supplyTotalPrice;

    @Schema(description = "세액")
    private Long taxTotalPrice;

    public static void setAdditionalData(List<TransactionStatementPartData> transactionStatementPartDataList) {
        for (int i = 0; i < transactionStatementPartDataList.size(); i++) {
            TransactionStatementPartData transactionStatementPartData = transactionStatementPartDataList.get(i);

            transactionStatementPartData.setNo(i);

            if (transactionStatementPartData.getCategoryName() == null) {
                continue;
            }

            if (transactionStatementPartData.getCategoryName().equals("보청기")){
                transactionStatementPartData.setSupplyTotalPrice(transactionStatementPartData.getPurchaseTotalPrice());
                transactionStatementPartData.setTaxTotalPrice(0L);
            }else{
                transactionStatementPartData.setSupplyTotalPrice(calculateSupplyAmount(transactionStatementPartData.getPurchaseTotalPrice()));
                transactionStatementPartData.setTaxTotalPrice(calculateTaxAmount(transactionStatementPartData.getPurchaseTotalPrice()));
            }
        }
    }
}
