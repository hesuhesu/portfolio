package com.hanahearing_mobile.mycare.dto.response;

import java.time.LocalDate;
import lombok.Builder;
import lombok.Data;

/** 문서함 목록 항목 */
@Data
@Builder
public class MyCareDocumentResponse {

	private String id;
	private String title;
	/** contract | subsidy | warranty | receipt | report */
	private String category;
	private LocalDate registeredDate;
	private String fileUrl;
	private String fileOrgName;
	/** insurance_document.sale_id — 보청기(판매)별 필터용 */
	private Long saleId;
}
