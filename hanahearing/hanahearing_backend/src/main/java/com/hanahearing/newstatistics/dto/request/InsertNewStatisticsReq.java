package com.hanahearing.newstatistics.dto.request;

import com.hanahearing.newstatistics.dto.model.InsertNewStatisticsAdItem;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "신규 통계 정보 입력 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertNewStatisticsReq {

	@Schema(description = "점포 ID(가맹점)", example = "1")
	@NotNull(message = "가맹점을 선택해주세요.")
	private Long franchiseId;

	@Schema(description = "입력연월(yyyy-MM)", example = "2026-04")
	@NotNull(message = "입력연월을 입력해주세요.")
	private String baseAt;

	// --- 인건비 ---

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

	// --- 인센티브 ---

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

	// --- 경비 ---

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

	// --- CMS ---

	@Schema(description = "CMS 가맹관리 인력")
	private Long franchiseManagementStaffCms;

	@Schema(description = "CMS 슈퍼바이저")
	private Long supervisorCms;

	@Schema(description = "CMS ANOS 운영비용")
	private Long anosOperatingCostCms;

	// --- 광고비 (1:M) ---

	@Schema(description = "광고비 채널 목록")
	@Valid
	private List<InsertNewStatisticsAdItem> adList;
}
