package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Schema(description = "멤버별 메뉴 권한 리스트")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MenuRoleList {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "member 외래키")
    private Long memberId;

    @Schema(description = "해당 하는 메뉴(menu 외래키)")
    private Long menuId;

    @Schema(description = "권한 (리눅스 방식처럼, 1: 조회, 2 : 쓰기/수정, 4: 삭제)")
    private Integer role;

    @Schema(description = "생성일")
    private LocalDateTime createdAt;

    @Schema(description = "수정일")
    private LocalDateTime updatedAt;
}
