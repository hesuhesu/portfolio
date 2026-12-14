package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminUserApproveReq {

    @Schema(description = "유저 oid")
    @NotNull(message = "회원을 선택해주세요.")
    private Integer memberOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교를 선택해주세요.")
    private Integer schoolOid;
}
