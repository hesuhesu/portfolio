package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** PATCH .../steps/{stepNo}/memo 요청 */
@Data
public class ServiceJourneyStepMemoPatchRequest {

	private String memo;
}
