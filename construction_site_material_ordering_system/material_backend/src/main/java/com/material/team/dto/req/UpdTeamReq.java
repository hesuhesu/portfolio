package com.material.team.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdTeamReq {
	
	@Schema(description = "팀명", example = "A팀")
    private String teamName;
	
	@Schema(description = "비고", example = "비고")
    private String description;
}

