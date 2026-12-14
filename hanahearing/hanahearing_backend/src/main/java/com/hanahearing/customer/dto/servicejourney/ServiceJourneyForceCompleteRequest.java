package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** PATCH .../steps/{stepNo}/force-complete 요청 */
@Data
public class ServiceJourneyForceCompleteRequest {

	private String reason;
}
