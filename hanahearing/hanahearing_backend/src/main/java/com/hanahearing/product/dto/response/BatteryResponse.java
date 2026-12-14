package com.hanahearing.product.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보청기 배터리 정보 response(select box)")
public class BatteryResponse {

	private String hearingAidBatteryId;
	@Schema(description = "배터리값")
	private String hearingAidBattery;
	private boolean deleteFlag;
}
