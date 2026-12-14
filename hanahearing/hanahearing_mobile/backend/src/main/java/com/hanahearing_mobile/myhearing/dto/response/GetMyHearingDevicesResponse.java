package com.hanahearing_mobile.myhearing.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** GET /api/myhearing/devices */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GetMyHearingDevicesResponse {

	private List<HearingAidDeviceResponse> devices;
	private SubsidySummaryResponse subsidySummary;
}
