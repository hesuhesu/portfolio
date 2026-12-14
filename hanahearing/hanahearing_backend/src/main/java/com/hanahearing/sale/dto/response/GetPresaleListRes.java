package com.hanahearing.sale.dto.response;

import com.hanahearing.sale.dto.model.PresaleItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "선결제상품 목록 응답")
public class GetPresaleListRes {

	@Schema(description = "선결제상품 목록")
	private List<PresaleItemData> data;

	@Schema(description = "전체 개수", example = "10")
	private Integer total;

	@Schema(description = "현재 페이지", example = "1")
	private Integer page;

	@Schema(description = "페이지 크기", example = "10")
	private Integer size;
}
