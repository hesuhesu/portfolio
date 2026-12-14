package com.hanahearing.franchiseprintauthority.dto.request;

import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityEnum;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EditFranchisePrintAuthorityReq {

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@ArraySchema(
			schema = @Schema(
					description = "가맹점 별 인쇄 권한 목록",
					implementation = FranchisePrintAuthorityEnum.class
			)
	)
	@NotNull(message = "권한 목록이 없습니다.")
	private List<String> authorityList;
}
