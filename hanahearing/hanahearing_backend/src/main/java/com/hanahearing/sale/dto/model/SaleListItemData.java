package com.hanahearing.sale.dto.model;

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
public class SaleListItemData {

	@Schema(description = "판매ID (일반 판매만; T체험 행은 null)")
	private Long saleId;

	@Schema(description = "체험 ID — 2차(판매) 결제 1회 이상 확정된 체험만 목록에 포함, 클릭 시 T착용 화면으로 이동")
	private Long experienceId;

	@Schema(description = "가맹점 ID (행 클릭·딥링크용)")
	private Integer franchiseId;

	@Schema(description = "판매번호")
	private String saleNumber;

	@Schema(description = "판매 상태, PENDING - 결제 전 / INPROGRESS - 결제 중 / PAID - 결제 완료 / CANCELED - 판매 취소")
	private String saleStatus;

	@Schema(description = "인도 완료 여부")
	private boolean isDelivered;

	@Schema(description = "상품명(XX외 N 건)")
	private String productName;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "판매가(총액)")
	private Long price;

	@Schema(description = "판매일")
	private LocalDate saleDate;

    @Schema(description = "상품 갯수")
	private Integer count;

}
