package com.hanahearing.repair.dto.response;

import com.hanahearing.repair.dto.model.RepairListItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "수리 목록 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetRepairListRes {

	@Schema(description = "수리 데이터")
	private List<RepairListItemData> itemList;

	@Schema(description = "총 개수")
	private Long total;
}
