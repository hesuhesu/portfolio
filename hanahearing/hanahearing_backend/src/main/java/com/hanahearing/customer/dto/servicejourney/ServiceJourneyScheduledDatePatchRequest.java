package com.hanahearing.customer.dto.servicejourney;

import java.time.LocalDate;
import lombok.Data;

/** PATCH .../steps/{stepNo}/scheduled-date 요청 (null 이면 예정일 삭제) */
@Data
public class ServiceJourneyScheduledDatePatchRequest {

	private LocalDate scheduledDate;
}
