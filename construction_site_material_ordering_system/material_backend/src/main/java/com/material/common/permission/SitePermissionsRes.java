package com.material.common.permission;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SitePermissionsRes {

    @Schema(description = "단가·금액 조회 가능 여부")
    private boolean viewPrice;

    public static SitePermissionsRes allTrue() {
        return SitePermissionsRes.builder()
                .viewPrice(true)
                .build();
    }

    public static SitePermissionsRes allFalse() {
        return SitePermissionsRes.builder()
                .viewPrice(false)
                .build();
    }
}
