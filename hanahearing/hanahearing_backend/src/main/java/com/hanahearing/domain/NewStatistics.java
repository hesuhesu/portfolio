package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계(7차) VO")
public class NewStatistics {

	@Schema(description = "신규 통계 ID")
	private Long newStatisticsId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "입력연월")
	private LocalDate baseAt;

	@Schema(description = "인건비1")
	private Long labor1;

	@Schema(description = "인건비2")
	private Long labor2;

	@Schema(description = "인건비3")
	private Long labor3;

	@Schema(description = "인건비4")
	private Long labor4;

	@Schema(description = "인건비5")
	private Long labor5;

	@Schema(description = "인센티브1")
	private Long incentive1;

	@Schema(description = "인센티브2")
	private Long incentive2;

	@Schema(description = "인센티브3")
	private Long incentive3;

	@Schema(description = "인센티브4")
	private Long incentive4;

	@Schema(description = "인센티브5")
	private Long incentive5;

	@Schema(description = "임차료")
	private Long rentExpense;

	@Schema(description = "운영비")
	private Long operatingExpense;

	@Schema(description = "차량비")
	private Long vehicleExpense;

	@Schema(description = "복리후생")
	private Long employeeBenefitsExpense;

	@Schema(description = "감가상각")
	private Long depreciationExpense;

	@Schema(description = "기타")
	private Long etc;

	@Schema(description = "CMS 가맹관리 인력")
	private Long franchiseManagementStaffCms;

	@Schema(description = "CMS 슈퍼바이저")
	private Long supervisorCms;

	@Schema(description = "CMS ANOS 운영비용")
	private Long anosOperatingCostCms;

	@Schema(description = "생성시간")
	private LocalDateTime createdAt;

	@Schema(description = "업데이트시간")
	private LocalDateTime updatedAt;

	@Schema(description = "삭제 시간")
	private LocalDateTime deletedAt;
}
