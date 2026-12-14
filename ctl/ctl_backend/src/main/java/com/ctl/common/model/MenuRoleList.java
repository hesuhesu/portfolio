package com.ctl.common.model;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuRoleList {
    private Long id;
    private Long memberId;
    private Long menuId;
    private Long role;
}
