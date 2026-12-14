package com.hanahearing.product.bulkupdate.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 작업 목록 조회 응답 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateListRes {

	@Schema(description = "작업 목록")
	private List<ProductBulkUpdateListItemRes> list;

	@Schema(description = "전체 건수")
	private int totalCount;
}
