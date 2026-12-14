package com.hanahearing.newstatistics.dto.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DownloadNewStatisticsCostRow {

	private String franchiseName;
	private String baseAt;
	private Long labor1;
	private Long labor2;
	private Long labor3;
	private Long labor4;
	private Long labor5;
	private Long incentive1;
	private Long incentive2;
	private Long incentive3;
	private Long incentive4;
	private Long incentive5;
	private Long rentExpense;
	private Long operatingExpense;
	private Long vehicleExpense;
	private Long employeeBenefitsExpense;
	private Long depreciationExpense;
	private Long etc;
	private Long franchiseManagementStaffCms;
	private Long supervisorCms;
	private Long anosOperatingCostCms;
}
