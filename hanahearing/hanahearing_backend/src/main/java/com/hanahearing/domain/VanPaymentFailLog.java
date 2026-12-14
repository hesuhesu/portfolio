package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.OffsetDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** VAN·결제 서버 실패 감사 로그 (성공은 저장하지 않음). */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VanPaymentFailLog {

	@Schema(description = "로그 ID")
	private Long vanPaymentFailLogId;

	@Schema(description = "결제 시도 상관 ID")
	private String correlationId;

	@Schema(description = "실패 단계")
	private String phase;

	@Schema(description = "도메인 유형 SALE/EXPERIENCE/REPAIR")
	private String domainType;

	private Long saleId;
	private Long experienceId;
	private Long repairId;
	private Long franchiseId;
	private Long customerId;
	private Integer userId;
	private Integer paymentType;
	private String operation;
	private Double paidAmount;
	private Double paidAmountTax;
	private Double paidAmountNoTax;
	private String installmentMonth;
	private String vanStatusCode;
	private String vanRejectCode;
	private String approvalNumber;
	private String uniqueTransactionId;
	private String exceptionCode;
	private String errorMessage;
	private String requestPayload;
	private String responsePayload;
	private OffsetDateTime vanRequestedAt;
	private OffsetDateTime vanRespondedAt;
	private OffsetDateTime loggedAt;
	private Long durationMs;
	private String clientSource;
	private String logSource;
	private OffsetDateTime createdAt;
}
