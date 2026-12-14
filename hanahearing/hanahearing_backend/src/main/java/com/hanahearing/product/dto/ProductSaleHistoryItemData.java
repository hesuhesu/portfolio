package com.hanahearing.product.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 목록 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductSaleHistoryItemData {

	@Schema(description = "판매ID")
	private Long saleId;

	@Schema(description = "판매일")
	private LocalDate saleDate;

	@Schema(description = "판매 상세 ID")
	private Long saleDetailId;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "판매 상세 상품 ID")
	private Long productId;

	@Schema(description = "판매 상세 재고 ID")
	private Long inventoryId;

	@Schema(description = "시리얼번호")
	private String serialNumber;

	@Schema(description = "판매 상태, PENDING - 결제 전 / INPROGRESS - 결제 중 / PAID - 결제 완료 / CANCELED - 판매 취소")
	private String saleStatus;

	@Schema(description = "인도 완료 여부")
	private boolean isDelivered;
}
