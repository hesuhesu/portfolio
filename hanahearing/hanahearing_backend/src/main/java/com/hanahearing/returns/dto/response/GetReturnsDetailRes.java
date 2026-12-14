package com.hanahearing.returns.dto.response;

import com.hanahearing.returns.dto.model.ReturnsDetailData;
import com.hanahearing.returns.dto.model.ReturnsDetailItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "반품 상세 조회 Res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetReturnsDetailRes {

	@Schema(hidden = true)
	private Long returnsId;

	@Schema(description = "반품 정보")
	private ReturnsDetailData returnsDetailData;

	@Schema(description = "반품 품목")
	private List<ReturnsDetailItemData> returnsDetailItemList;

	@Schema(hidden = true)
	private Long userId;
}
