package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 비용 요약 응답")
public class NewStatisticsSummaryResponse {

	@Schema(description = "신규 통계 ID")
	private Long newStatisticsId;

	@Schema(description = "인건비 합계 (labor1~5)")
	private Long totalLabor;

	@Schema(description = "인센티브 합계 (incentive1~5)")
	private Long totalIncentive;

	@Schema(description = "임차료")
	private Long rentExpense;

	@Schema(description = "운영비")
	private Long operatingExpense;

	@Schema(description = "차량비")
	private Long vehicleExpense;

	@Schema(description = "복리후생비")
	private Long employeeBenefitsExpense;

	@Schema(description = "감가상각비")
	private Long depreciationExpense;

	@Schema(description = "기타 비용")
	private Long etc;

	@Schema(description = "CMS 가맹관리 인력")
	private Long franchiseManagementStaffCms;

	@Schema(description = "CMS 슈퍼바이저")
	private Long supervisorCms;

	@Schema(description = "CMS ANOS 운영비용")
	private Long anosOperatingCostCms;

	@Schema(description = "채널별 광고비 요약 목록")
	private List<AdChannelSummaryItem> adChannelList;
}
