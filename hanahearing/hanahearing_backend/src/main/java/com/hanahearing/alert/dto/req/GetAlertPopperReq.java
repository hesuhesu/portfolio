package com.hanahearing.alert.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetAlertPopperReq {

	@JsonIgnore
	@Schema(description = "사용자 ID")
	private Integer userId;

	@JsonIgnore
	@Schema(description = "공지사항 알림(ref_type='N') 제외 여부")
	private Boolean excludeNoticeAlerts;

	@Schema(description = "조회 해올 데이터 개수, API 설명 참조")
	private Integer emptyQueueSize;
}
