package com.ctl.security.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MenuPermissionMapper {

    Integer findRoleByMemberIdAndMenuId(
            @Param("memberId") Long memberId,
            @Param("menuId") Long menuId
    );
}
