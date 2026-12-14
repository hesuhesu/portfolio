package com.hanahearing.hqinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Data;

@Data
public class UpdateHqInvoicePayAvailableFlagReq {

	@Schema(description = "본부 납부 허용할 청구 ID(PK) 목록")
	@NotNull(message = "납부 허용 할 청구 건을 선택해주세요.")
	@NotEmpty(message = "납부 허용 할 청구 건을 선택해주세요.")
	private List<Integer> hqInvoiceIdList;
}
