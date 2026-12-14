package com.hanahearing.sale.dto.request;

import com.hanahearing.sale.dto.model.InsertSaleItemData;
import com.hanahearing.sale.dto.model.UpdateSaleBasicData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 수정 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateSaleReq {

	@Schema(description = "판매 정보")
	@NotNull(message = "판매 정보가 없습니다.")
	@Valid
	private UpdateSaleBasicData basicData;

	@Schema(description = "판매 목록")
	@NotNull(message = "판매 품목을 추가해주세요.")
	@NotEmpty(message = "판매 품목을 추가해주세요.")
	@Valid
	private List<InsertSaleItemData> itemDataList;
}
