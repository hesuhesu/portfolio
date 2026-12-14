package com.straumann.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TodaySessionRes {
    @Schema(description = "접속일시")
    private LocalDateTime loginTime;
    @Schema(description = "사용자 구분")
    private String role;
    @Schema(description = "아이디")
    private String uid;
    @Schema(description = "사용자명")
    private String name;
}
