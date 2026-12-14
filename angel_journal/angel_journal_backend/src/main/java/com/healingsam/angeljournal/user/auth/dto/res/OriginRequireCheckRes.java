package com.healingsam.angeljournal.user.auth.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OriginRequireCheckRes {

    @Schema(description = "천사일지 인증 필요 여부(Y: 필요, N: 필요없음)")
    private YN isRequire;
}
