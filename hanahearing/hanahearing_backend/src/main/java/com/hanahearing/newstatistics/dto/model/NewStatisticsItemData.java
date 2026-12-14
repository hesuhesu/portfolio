package com.hanahearing.newstatistics.dto.model;

import com.hanahearing.domain.NewStatistics;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계(7차) Item Data")
public class NewStatisticsItemData {

	@Schema(description = "신규 통계 ID")
	private Long newStatisticsId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "입력연월")
	private LocalDate baseAt;

	@Schema(description = "물류비용")
	private Long purchaseTotal;

	@Schema(description = "매출")
	private Long saleTotal;

	@Schema(description = "로열티")
	private Long royaltyTotal;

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

	@Schema(description = "광고비 채널별 목록")
	private List<NewStatisticsAdItemData> adList;

	// --- Factory Methods ---

	@Schema(description = "인건비 합계")
	public Long getTotalLabor() {
		return sum(labor1, labor2, labor3, labor4, labor5);
	}

	@Schema(description = "인센티브 합계")
	public Long getTotalIncentive() {
		return sum(incentive1, incentive2, incentive3, incentive4, incentive5);
	}

	@Schema(description = "경비 합계 (임차료 + 운영비 + 차량비 + 복리후생 + 감가상각 + 기타)")
	public Long getTotalExpense() {
		return sum(rentExpense, operatingExpense, vehicleExpense,
				employeeBenefitsExpense, depreciationExpense, etc);
	}

	// --- Composition: Domain → Item 변환 ---

	public static NewStatisticsItemData from(NewStatistics entity) {
		if (entity == null) {
			return null;
		}
		return NewStatisticsItemData.builder()
				.newStatisticsId(entity.getNewStatisticsId())
				.franchiseId(entity.getFranchiseId())
				.baseAt(entity.getBaseAt())
				.labor1(entity.getLabor1())
				.labor2(entity.getLabor2())
				.labor3(entity.getLabor3())
				.labor4(entity.getLabor4())
				.labor5(entity.getLabor5())
				.incentive1(entity.getIncentive1())
				.incentive2(entity.getIncentive2())
				.incentive3(entity.getIncentive3())
				.incentive4(entity.getIncentive4())
				.incentive5(entity.getIncentive5())
				.rentExpense(entity.getRentExpense())
				.operatingExpense(entity.getOperatingExpense())
				.vehicleExpense(entity.getVehicleExpense())
				.employeeBenefitsExpense(entity.getEmployeeBenefitsExpense())
				.depreciationExpense(entity.getDepreciationExpense())
				.etc(entity.getEtc())
				.createdAt(entity.getCreatedAt())
				.updatedAt(entity.getUpdatedAt())
				.build();
	}

	private static Long sum(Long... values) {
		long total = 0L;
		for (Long v : values) {
			if (v != null) {
				total += v;
			}
		}
		return total;
	}
}
