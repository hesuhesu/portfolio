package com.hanahearing.sale.dto.request;

import com.hanahearing.sale.dto.model.InsertSaleBasicData;
import com.hanahearing.sale.dto.model.InsertSaleItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 등록 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertSaleReq {

	@Schema(description = "판매 정보")
	@NotNull(message = "판매 정보가 없습니다.")
	@Valid
	private InsertSaleBasicData basicData;

	@Schema(description = "판매 목록")
	@NotNull(message = "판매 품목을 추가해주세요.")
	@NotEmpty(message = "판매 품목을 추가해주세요.")
	@Valid
	private List<InsertSaleItemData> itemDataList;
}
