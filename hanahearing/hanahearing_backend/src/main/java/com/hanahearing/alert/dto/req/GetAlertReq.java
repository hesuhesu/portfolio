package com.hanahearing.alert.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetAlertReq extends PaginationReq {

	@JsonIgnore
	@Schema(description = "사용자 ID")
	private Integer userId;

	@JsonIgnore
	@Schema(description = "공지사항 알림(ref_type='N') 제외 여부")
	private Boolean excludeNoticeAlerts;
}
