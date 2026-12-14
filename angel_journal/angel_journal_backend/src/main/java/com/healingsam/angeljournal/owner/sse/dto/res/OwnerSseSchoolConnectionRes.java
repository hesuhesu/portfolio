package com.healingsam.angeljournal.owner.sse.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "기관별 SSE 연결 수")
public class OwnerSseSchoolConnectionRes {

    @Schema(description = "기관(학교) OID", example = "101")
    private Integer schoolOid;

    @Schema(description = "해당 기관 활성 연결 수", example = "5")
    private int connectionCount;
}
