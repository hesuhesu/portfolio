package com.hanahearing.repair.dto.request;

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
@Schema(description = "수리 결제 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class CancelRepairPaymentReq extends CancelPaymentReqBase {

	@Schema(description = "수리 ID")
	@NotNull(message = "수리 건 ID가 없습니다.")
	@Min(value = 1, message = "수리 건 ID가 없습니다.")
	private Long repairId;
}
