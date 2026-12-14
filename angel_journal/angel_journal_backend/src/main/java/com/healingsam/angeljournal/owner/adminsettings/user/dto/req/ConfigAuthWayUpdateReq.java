package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "인증 방식 설정 수정 요청")
public class ConfigAuthWayUpdateReq {

    @Schema(description = "인증 방식 (EMAIL, SMS, EMAIL|SMS, SMS|EMAIL 등 순서무관)", example = "EMAIL")
    @NotBlank(message = "인증 방식은 필수입니다")
    private String authWay;
}
