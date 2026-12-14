package com.healingsam.angeljournal.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OriginCheckReq {

    @Schema(description = "천사일지 id")
    @NotBlank(message = "기존 천사일지 아이디를 입력해주세요.")
    private String id;

    @Schema(description = "천사일지 비밀번호")
    @NotBlank(message = "천사일지 비밀번호를 입력해주세요.")
    private String password;

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;
}
