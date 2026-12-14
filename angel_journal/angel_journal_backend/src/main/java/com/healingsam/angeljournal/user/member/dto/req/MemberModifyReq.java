package com.healingsam.angeljournal.user.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberModifyReq {

    @Schema(hidden = true)
    private Integer memberOid;

    private String name;
    private String mobilePhone;
    private String email;
    private String newPassword;
    private String newPassword2;
}
