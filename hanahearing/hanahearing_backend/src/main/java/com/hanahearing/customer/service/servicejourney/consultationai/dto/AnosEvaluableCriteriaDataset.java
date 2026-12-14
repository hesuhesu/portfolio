package com.hanahearing.customer.service.servicejourney.consultationai.dto;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** anos-consultation-evaluable-criteria.json 루트 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnosEvaluableCriteriaDataset {

	/** criteria 파일 스키마 버전 */
	private String version;
	private List<AnosEvaluableCriterionItem> items;
}
