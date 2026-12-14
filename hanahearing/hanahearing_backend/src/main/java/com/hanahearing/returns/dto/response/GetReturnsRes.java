package com.hanahearing.returns.dto.response;

import com.hanahearing.returns.dto.model.ReturnsData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "반품 목록 조회 Res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetReturnsRes {

	@Schema(description = "반품 데이터")
	private List<ReturnsData> datas;

	@Schema(description = "총 개수")
	private Long total;
}
