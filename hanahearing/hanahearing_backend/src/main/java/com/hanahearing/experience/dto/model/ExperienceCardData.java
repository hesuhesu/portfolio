package com.hanahearing.experience.dto.model;

import static com.hanahearing.inventory.dto.InventoryTypeEnum.INVENTORY_TYPE_SCHEMA;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.van.dto.model.PaymentItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객정보 중간 탭 체험 카드 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ExperienceCardData implements CustomerMiddleCardCommon {

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "접수일시")
	private LocalDateTime receiptAt;

	@Schema(description = "체험 시작기간")
	private LocalDateTime experienceStartAt;

	@Schema(description = "체험 종료기간")
	private LocalDateTime experienceEndAt;

	@Schema(description = "결제일시(null 아니면 상태명: 체험 중)")
	private LocalDateTime paidAt;

	@Schema(description = "취소일시(null 아니면 상태명: 체험취소)")
	private LocalDateTime canceledAt;

	@Schema(description = "회수일시(null 아니면 상태명: 회수완료")
	private LocalDateTime retrieveAt;

	@Schema(description = "등록일시")
	private LocalDateTime createdAt;

	@Schema(description = "판매일시(null 아니면 상태명: 판매완료")
	private LocalDateTime saleAt;

	@Schema(description = "인도 완료 여부")
	private Boolean isDelivered;

	@Schema(description = "인도 완료 일시")
	private LocalDateTime deliveredAt;

	@Schema(description = "판매 금액 (보증금 포함)")
	private Long saleAmount;

	@Schema(description = "참고")
	private String remark;

	@Schema(description = "선수금")
	private Long price;

	@Schema(description = "선택한 보청기 재고")
	private Long inventoryId;

	@Schema(description = "선택한 보청기 재고의 상품 ID")
	private Long productId;

	@Schema(description = "방향")
	private String side;

	@Schema(description = "선택한 보청기 재고의 시리얼 넘버")
	private String serialNumber;

	@Schema(description = INVENTORY_TYPE_SCHEMA)
	private String inventoryType;

	@Schema(description = "상품 정보 데이터", example = "")
	private ProductDetailData productDetailData;

	@Schema(description = "체험 구분")
	private String experienceType;

	@Schema(description = "담당자")
	private Long managerId;

	@Schema(description = "담당자명")
	private String managerName;

	@Schema(description = "가맹점")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "고객ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "결제 항목")
	private List<PaymentItemData> paymentItemInfo;

	@Schema(description = "체험 동의서 및 신분증 사본")
	private List<ExperienceFileData> fileList;

	@Schema(description = "체험 품목 목록")
	private List<ExperienceDetailItemData> itemDataList = new ArrayList<>();

	@Schema(description = "체험 동의서")
	private ExperienceAcceptanceData experienceAcceptance;

	@Schema(description = "카드 타입")
	@JsonProperty("dataType")
	private final String dataType = "experience";

	@Override
	@JsonProperty("createdDateForSort")
	public LocalDateTime getDateForSort() {
		return createdAt;
	}
}
