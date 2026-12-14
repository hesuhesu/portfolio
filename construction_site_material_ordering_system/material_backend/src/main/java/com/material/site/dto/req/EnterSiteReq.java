package com.material.site.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EnterSiteReq {
	
	@Schema(description = "입장할 현장 pk")
    @NotNull
    private Long siteId;
	
	@Schema(description = "입장할 팀 pk")
    private Long teamId;

	@Schema(description = "직무 * ")
	@NotEmpty
    private String job;
    
}
