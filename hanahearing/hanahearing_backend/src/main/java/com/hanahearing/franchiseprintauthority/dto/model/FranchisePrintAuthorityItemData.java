package com.hanahearing.franchiseprintauthority.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class FranchisePrintAuthorityItemData {

	@Schema(description = "가맹점 별 인쇄 권한 ID")
	private Long franchisePrintAuthorityId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "권한명")
	private String authorityName;
}
