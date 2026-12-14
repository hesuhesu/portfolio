package com.hanahearing.sms.scheduled.dto.response;

import com.hanahearing.sms.scheduled.dto.model.SmsScheduledItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(name = "sms 예약 발송 목록 조회 res")
public class GetSmsScheduledRes {

	@Schema(description = "데이터 목록")
	private List<SmsScheduledItemData> dataList;

	@Schema(description = "검색 결과 수")
	private Long total;

	@Schema(description = "예약 발송 활성화 여부")
	private Boolean isEnable;
}
