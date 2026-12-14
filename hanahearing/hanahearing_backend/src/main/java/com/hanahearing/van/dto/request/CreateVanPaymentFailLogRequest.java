package com.hanahearing.van.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import java.time.OffsetDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** FE/BE 공통 VAN 결제 실패 로그 적재 요청. */
@Schema(description = "VAN 결제 실패 로그 생성 요청")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateVanPaymentFailLogRequest {

	@Schema(description = "결제 시도 상관 ID")
	private String correlationId;

	@NotBlank
	@Schema(description = "실패 단계 VAN_REQUEST|VAN_RESPONSE|BE_PERSIST|ABORT")
	private String phase;

	@NotBlank
	@Schema(description = "SALE|EXPERIENCE|REPAIR")
	private String domainType;

	private Long saleId;
	private Long experienceId;
	private Long repairId;
	private Long franchiseId;
	private Long customerId;
	private Integer userId;
	private Integer paymentType;

	@Schema(description = "PAY (기본)")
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
	private Long durationMs;
	private String clientSource;

	@Schema(description = "FE|BE")
	private String logSource;
}
