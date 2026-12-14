package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class UserFranchise {

	@Schema(description = "사용자-가맹점 매핑 ID", hidden = true)
	private int userFranchiseId;

	@Schema(description = "사용자 ID")
	private int userId;

	@Schema(description = "센터 ID")
	private int franchiseId;

	@Schema(description = "센터명", hidden = true)
	private String centerName;

	@Schema(description = "가맹점 코드 /  G.기존지점, S.신규지점, SP1.특수지점1, SP2.특수지점2, HP", hidden = true)
	private String franchiseCode;

	private String franchiseBank;

	@Schema(description = "가맹점 전화번호")
	private String registrationNumber;

	@Schema(description = "보청기 로열티 적용 여부")
	private Boolean hearingAidRoyaltyAccept;

	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty;

	@Schema(description = "가맹 브랜드 (HANA / CARE)")
	private String franchiseBrand;

	private Boolean mainFlag;

}
