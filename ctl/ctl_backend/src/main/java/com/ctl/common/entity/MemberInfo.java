package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Schema(description = "멤버 정보")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MemberInfo {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "전화번호")
    private String phone;

    @Schema(description = "입사일")
    private LocalDate joinDate;

    @Schema(description = "직책 ID")
    private Long positionId;

    @Schema(description = "부서 ID")
    private Long departmentId;

    @Schema(description = "생성일")
    private LocalDateTime createdAt;

    @Schema(description = "수정일")
    private LocalDateTime updatedAt;
}
