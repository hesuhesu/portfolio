package com.hanahearing.experience.dto.request;

import com.hanahearing.van.dto.model.RequestPaymentReqBase;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;


@EqualsAndHashCode(callSuper = true)
@Schema(description = "체험 결제 요청 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class RequestExperiencePaymentReq extends RequestPaymentReqBase {

	@Schema(description = "체험 ID")
	@NotNull(message = "체험 ID가 없습니다.")
	@Min(value = 1, message = "체험 ID가 없습니다.")
	private Long experienceId;

	@Schema(description = "판매 금액 (2차 결제 시 필수, 보증금 포함)")
	private Long saleAmount;

	@Schema(description = "예약 문자 전송 스킵 여부")
	@Builder.Default
	private Boolean isSkipSend = false;
}
