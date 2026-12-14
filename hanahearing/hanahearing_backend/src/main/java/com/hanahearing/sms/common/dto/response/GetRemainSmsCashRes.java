package com.hanahearing.sms.common.dto.response;

import com.hanahearing.sms.aligo.dto.response.MessageRemainRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
@Schema(name = "남은 발송가능 건수 확인 res")
public class GetRemainSmsCashRes {

	@Schema(description = "단문")
	private Integer smsCnt;

	@Schema(description = "장문")
	private Integer lmsCnt;

	@Schema(description = "그림")
	private Integer mmsCnt;

	public static GetRemainSmsCashRes fromData(MessageRemainRes res) {
		return GetRemainSmsCashRes.builder()
				.smsCnt(res.getSmsCnt())
				.lmsCnt(res.getLmsCnt())
				.mmsCnt(res.getMmsCnt())
				.build();
	}
}
