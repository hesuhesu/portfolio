package com.hanahearing.returns.dto.request;

import com.hanahearing.returns.dto.model.InsertReturnsItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "반품 등록 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertReturnsReq {

	@Schema(hidden = true)
	private Long returnsId;

	@Schema(description = "담당자 ID", hidden = true)
	private Long managerId;

	@Schema(description = "판매 ID, 판매 - 판매 취소 및 공장 반품일 경우에만 있음")
	private Long saleId;

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점이 없습니다.")
	@Min(value = 1, message = "가맹점이 없습니다.")
	private Long franchiseId;

	@Schema(description = "반품 품목")
	@NotNull(message = "반품 품목이 없습니다.")
	@NotEmpty(message = "반품 품목이 없습니다.")
	private List<InsertReturnsItemData> returnsItemData;

	@Schema(description = "반품 유형, N: 일반반품 / F: 공장반품")
	private String returnsType;

	@Schema(description = "판매 ID, 판매 - 판매 취소 및 공장 반품일 경우에만 있음", hidden = true)
	private Long experienceId;
}
