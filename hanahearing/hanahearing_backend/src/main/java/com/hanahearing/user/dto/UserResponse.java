package com.hanahearing.user.dto;


import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@Builder
public class UserResponse {
    @Schema(description = "pk")
    private int id;

    @Schema(description = "로그인 ID")
    private String loginId;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "핸드폰 번호")
    private String mobilePhone;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "")
    private LocalDate registeredAt;

    @Schema(description = "")
    private LocalDate updatedAt;

    @Schema(description = "계정 권한")
    private String role;

    @Schema(description = "계정 상태")
    private String status;

    @Schema(description = "가맹점 PK")
    private List<Integer> franchiseIds;
}