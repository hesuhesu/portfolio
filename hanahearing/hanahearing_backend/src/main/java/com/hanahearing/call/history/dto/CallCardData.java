package com.hanahearing.call.history.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.van.dto.model.PaymentItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Schema(description = "고객정보 중간 탭 전화 카드 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CallCardData implements CustomerMiddleCardCommon {

	@Schema(description = "전화 ID")
	private Long callHistoryId;

	@Schema(description = "고객 ID")
	private Long customerId;
	private String customerName;
	private String customerAlias;
	private String customerBirth;

	@Schema(description = "생성일시")
    private LocalDateTime createdAt;

    private String memo;
    private String callStatus;
    private String receivedNumber;
    private String number;
    private String callTime;

    private List<CallCardData> children = new ArrayList<>();


	@Override
	@JsonProperty("createdDateForSort")
	public LocalDateTime getDateForSort() {
		return createdAt;
	}
}
