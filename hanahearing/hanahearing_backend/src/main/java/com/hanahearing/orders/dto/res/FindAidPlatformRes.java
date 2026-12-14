package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.Platform;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindAidPlatformRes {
    @Schema(description = "", example = " ")
    private Integer platformId;

    @Schema(description = "", example = " ")
    private String platformName;

    public static FindAidPlatformRes fromEntity(Platform platform) {
        return FindAidPlatformRes.builder()
                .platformId(platform.getPlatformId())
                .platformName(platform.getPlatformName())
                .build();
    }

    public static List<FindAidPlatformRes> fromEntities(List<Platform> platformList) {
        return platformList.stream()
                .map(FindAidPlatformRes::fromEntity)
                .toList();
    }
}
