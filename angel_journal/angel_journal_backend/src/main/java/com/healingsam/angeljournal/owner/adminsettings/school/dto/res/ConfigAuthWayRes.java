package com.healingsam.angeljournal.owner.adminsettings.school.dto.res;

import com.healingsam.angeljournal.owner.adminsettings.user.enums.AuthWayType;
import com.healingsam.angeljournal.user.domain.Config;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "인증 방식 설정 응답")
public class ConfigAuthWayRes {

    @Schema(description = "설정 PK")
    private Integer idx;

    @Schema(description = "설정 타입")
    private String type;

    @Schema(description = "인증 방식 (EMAIL, SMS, EMAIL|SMS)")
    private AuthWayType authWay;

    @Schema(description = "생성 일시")
    private LocalDateTime createdDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedDt;

    /**
     * Config 엔티티에서 응답 DTO로 변환
     * @param config Config 엔티티
     * @return ConfigAuthWayRes
     */
    public static ConfigAuthWayRes from(Config config) {
        return ConfigAuthWayRes.builder()
                .idx(config.getIdx())
                .type(config.getType())
                .authWay(AuthWayType.fromValue(config.getValue()))
                .createdDt(config.getCreatedDt())
                .updatedDt(config.getUpdatedDt())
                .build();
    }
}
