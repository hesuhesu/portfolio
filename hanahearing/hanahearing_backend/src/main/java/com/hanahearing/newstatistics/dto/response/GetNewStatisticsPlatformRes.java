package com.hanahearing.newstatistics.dto.response;

import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 플랫폼 목록 Res")
public class GetNewStatisticsPlatformRes {

	@Schema(description = "플랫폼 목록")
	private List<NewStatisticsPlatformItem> list;

	@Schema(description = "데이터 갯수")
	private Long total;
}
