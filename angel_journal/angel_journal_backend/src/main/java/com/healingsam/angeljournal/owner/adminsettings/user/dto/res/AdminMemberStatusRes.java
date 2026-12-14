package com.healingsam.angeljournal.owner.adminsettings.user.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 상태 정보")
public class AdminMemberStatusRes {

    @Schema(description = "회원 OID", example = "456")
    private Integer memberOid;

    @Schema(description = "사용여부 (A=사용중, D=사용해지)", example = "D")
    private String dbsts;

}
