package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.Date;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Customer {

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "담당 센터 ID")
	private Integer franchiseId;

	@Schema(description = "고객 코드")
	private String code;

	@Schema(description = "고객 이름")
	private String name;

	@Schema(description = "고객 별칭")
	private String alias;

	@Schema(description = "고객 분류 (1:구매, 2:미구매, 3:체험착용)")
	private String type;

	@Schema(description = "이메일")
	private String email;

	@Schema(description = "생년월일")
	private Date birth;

	@Schema(description = "성별 1.남,2.여")
	private String gender;

	@Schema(description = "장애 정도 (0: 없음, 1: 경증, 2: 중증)")
	private String disability;

	@Schema(description = "수급자 여부")
	private Boolean isBeneficiary;

	@Schema(description = "비고")
	private String remarks;

	@Schema(description = "가입 경로")
	private String referralSource;

	@Schema(description = "가입 경로 상세")
	private String referralSourceDetail;

	@Schema(description = "활성 여부")
	private Boolean isActive;


	@Schema(description = "담당자 ID")
	private Integer chargeUserId;

	@Schema(description = "담당자 이름", hidden = true)
	private String chargeUserName;

	@Schema(description = "가맹점 이름", hidden = true)
	private String franchiseName;

	@Schema(description = "가맹점 CAT ID", hidden = true)
	private String franchiseCatId;

	@Schema(description = "가맹점 사업자 등록번호", hidden = true)
	private String registrationNumber;

	@Schema(description = "모바일 앱 적립금")
	private Long appPoint;
}
