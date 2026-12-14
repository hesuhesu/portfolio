package com.hanahearing_mobile.mycare.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Data;

/** GET /api/mycare/documents 응답 */
@Data
@Builder
public class GetMyCareDocumentsResponse {

	private List<MyCareDocumentResponse> documents;
	private MyCareDocumentSummaryResponse summary;
}
