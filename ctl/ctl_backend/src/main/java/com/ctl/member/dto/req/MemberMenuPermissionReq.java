package com.ctl.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MemberMenuPermissionReq {

    @NotNull(message = "메뉴 ID는 필수입니다.")
    @Schema(description = "메뉴 ID")
    private Long menuId;

    @Schema(description = "메뉴 권한 (조회:1, 수정:2, 삭제:4 조합. 없으면 0)")
    private Long role;
}
