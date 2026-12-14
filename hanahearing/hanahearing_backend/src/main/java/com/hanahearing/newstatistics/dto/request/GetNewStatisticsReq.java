package com.hanahearing.newstatistics.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Schema(description = "신규 통계 정보 입력 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetNewStatisticsReq extends PaginationReq {

	@Schema(description = "점포 ID(가맹점, -1이면 전체)")
	private Long franchiseId;

	@Schema(description = "기간 시작(yyyy-MM)")
	private String startAt;

	@Schema(description = "기간 종료(yyyy-MM)")
	private String endAt;
}
