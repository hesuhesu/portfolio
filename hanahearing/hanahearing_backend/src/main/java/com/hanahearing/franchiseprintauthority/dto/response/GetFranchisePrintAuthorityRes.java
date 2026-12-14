package com.hanahearing.franchiseprintauthority.dto.response;

import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityEnum;
import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityItemData;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetFranchisePrintAuthorityRes {

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@ArraySchema(
			schema = @Schema(
					description = "가맹점 별 인쇄 권한 목록",
					implementation = FranchisePrintAuthorityEnum.class
			)
	)
	private List<FranchisePrintAuthorityItemData> authorityList;
}
