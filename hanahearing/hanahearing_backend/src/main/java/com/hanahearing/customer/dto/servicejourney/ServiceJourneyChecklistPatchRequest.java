package com.hanahearing.customer.dto.servicejourney;

import java.util.List;
import lombok.Data;

/** PATCH .../steps/{stepNo}/checklist 요청 */
@Data
public class ServiceJourneyChecklistPatchRequest {

	private List<ServiceJourneyChecklistItemPatch> items;
}
