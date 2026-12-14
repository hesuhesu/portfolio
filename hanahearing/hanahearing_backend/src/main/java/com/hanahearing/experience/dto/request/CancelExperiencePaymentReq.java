package com.hanahearing.experience.dto.request;

import com.hanahearing.van.dto.model.CancelPaymentReqBase;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;


@EqualsAndHashCode(callSuper = true)
@Schema(description = "체험 결제 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class CancelExperiencePaymentReq extends CancelPaymentReqBase {

	@Schema(description = "체험 ID")
	@NotNull(message = "체험 건 ID가 없습니다.")
	@Min(value = 1, message = "체험 건 ID가 없습니다.")
	private Long experienceId;
}
