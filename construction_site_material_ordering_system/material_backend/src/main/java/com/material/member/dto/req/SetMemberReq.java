package com.material.member.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SetMemberReq {

    @Hidden
    private Long memberId;

    @NotNull(message = "회사 ID를 입력해주세요.")
    private Long companyId;

    @NotNull(message = "팀 ID를 입력해주세요.")
    private Long teamId;

    @NotBlank(message = "이름을 입력해주세요.")
    private String name;

    private String phone;
    private String email;
    private String position;
    private String job;
    private String description;
}

