package com.ctl.member.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberMenuPermissionRes {

    @Schema(description = "메뉴 ID")
    private Long menuId;

    @Schema(description = "메뉴명")
    private String menuName;

    @Schema(description = "메뉴 권한 (조회:1, 수정:2, 삭제:4 조합. 없으면 0)")
    private Long role;
}
