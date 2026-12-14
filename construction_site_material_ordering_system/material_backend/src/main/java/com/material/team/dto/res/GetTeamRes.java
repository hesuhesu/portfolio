package com.material.team.dto.res;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetTeamRes {

    @Schema(description = "팀 PK")
    private Long teamId;

    @Schema(description = "팀명")
    private String teamName;

    @Schema(description = "비고")
    private String description;

    @Schema(description = "등록일")
    private LocalDateTime createdAt;

    @Schema(description = "수정일")
    private LocalDateTime updatedAt;

    /** JOIN - site 정보 */
    @Schema(description = "현장 PK")
    private Long siteId;

    @Schema(description = "현장명")
    private String siteName;

    /** Join - company 정보 */
    @Schema(description = "회사 pk")
    private Long companyId;
    @Schema(description = "회사명")
    private String companyName;

}

