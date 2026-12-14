package com.hanahearing.purchase.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "매입 조회 Response DTO")
public class PurchaseResponse {

	@Schema(description = "매입 데이터")
	private List<PurchaseResponseData> datas;
	@Schema(description = "총 개수")
	private Long total;
}
