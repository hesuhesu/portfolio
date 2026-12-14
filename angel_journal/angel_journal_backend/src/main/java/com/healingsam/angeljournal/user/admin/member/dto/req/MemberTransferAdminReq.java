package com.healingsam.angeljournal.user.admin.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberTransferAdminReq {

    @Schema(description = "관리자를 양도하는 유저 oid")
    @NotNull(message = "유저 정보(oid)가 누락되었습니다.")
    private Integer memberOid;

    @Schema(description = "관리자를 양도 받는 유저 oid")
    @NotNull(message = "유저 정보(oid)가 누락되었습니다.")
    private Integer newMemberOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;
}
