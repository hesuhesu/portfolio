package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** GET /service-journey 응답 */
@Data
public class ServiceJourneyGetResponse {

	private ServiceJourneyFocusDto focus;
	private ServiceJourneyDto journey;
}
