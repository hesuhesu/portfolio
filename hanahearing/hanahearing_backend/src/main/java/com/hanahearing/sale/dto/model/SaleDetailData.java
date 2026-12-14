package com.hanahearing.sale.dto.model;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 상세 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaleDetailData {

	@Schema(description = "판매ID")
	private Long saleId;

	@Schema(description = "판매 번호")
	private String saleCode;

	@Schema(description = "판매 상태, PENDING - 결제 전 / INPROGRESS - 결제 중 / PAID - 결제 완료 / CANCELED - 판매 취소")
	private String saleStatus;

	@Schema(description = "고객ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "고객 연락처")
	private String customerPhoneNumber;

	@Schema(description = "고객 생년월일")
	private String customerBirth;

	@Schema(description = "가맹점ID")
	private Integer franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "판매일")
	private String saleDate;

	@Schema(description = "담당자")
	private Integer managerId;

	@Schema(description = "담당자명")
	private String managerName;

	@Schema(description = "인도예정일")
	private LocalDate deliveryDate;

	@Schema(description = "인도 완료 여부")
	private boolean isDelivered;

	@Schema(description = "인도완료일")
	private LocalDateTime deliveredDate;

	@Schema(description = "서명 원본 경로")
	private String signatureOriginal;

	@Schema(description = "업로드된 서명 경로")
	private String signatureUploaded;

	@Schema(description = "신청 완료 여부")
	private boolean isApplied;

	@Schema(description = "신청완료일")
	private LocalDateTime appliedDate;

	@Schema(description = "신청 서명 원본 경로")
	private String signatureApplyOriginal;

	@Schema(description = "업로드된 신청 서명 경로")
	private String signatureApplyUploaded;

	@Schema(description = "코멘트")
	private String comment;

	@Schema(description = "등록일시")
	private LocalDateTime createdDate;
}
