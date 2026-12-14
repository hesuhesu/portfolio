package com.material.member.dto.req;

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
public class UpdMemberReq {
    private String name;
    private String phone;
    private String email;
    private String position;
    private String job;
    private String description;
    private Long siteId;
    private Long teamId;
}
