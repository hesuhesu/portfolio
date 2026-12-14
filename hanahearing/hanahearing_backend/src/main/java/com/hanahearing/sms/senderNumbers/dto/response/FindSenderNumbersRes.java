package com.hanahearing.sms.senderNumbers.dto.response;

import com.hanahearing.sms.senderNumbers.dto.model.SenderNumbersData;
import com.hanahearing.sms.senderNumbers.dto.request.FindSenderNumbersReq;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
@Schema(name = "sms 발신번호 목록 조회 res")
public class FindSenderNumbersRes {

	@Schema(description = "발신번호 리스트", example = "")
	private List<SenderNumbersData> senderNumbersDataList;

	@Schema(description = "totalCount", example = "")
	private int totalCount;

	public static FindSenderNumbersRes fromData(FindSenderNumbersReq req,
			List<SenderNumbersData> senderNumbersDataList, int totalCount) {
		for (int i = 0; i < senderNumbersDataList.size(); i++) {
			SenderNumbersData senderNumbersData = senderNumbersDataList.get(i);
			senderNumbersData.setIndex(req.getOffset() + i + 1);
		}

		return FindSenderNumbersRes.builder()
				.senderNumbersDataList(senderNumbersDataList)
				.totalCount(totalCount)
				.build();
	}
}
