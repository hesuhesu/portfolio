package com.straumann.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SalesTeamRes {
    @Schema(description = "팀 코드")
    private String teamCode;
    @Schema(description = "팀명")
    private String teamName;
    @Schema(description = "팀장 sgrp")
    private String leaderSgrp;
    @Schema(description = "팀장 이름")
    private String leaderName;
    @Schema(description = "팀원 수")
    private Integer memberCount;
    @Schema(description = "팀원 sgrp 목록")
    private List<String> members;
}
