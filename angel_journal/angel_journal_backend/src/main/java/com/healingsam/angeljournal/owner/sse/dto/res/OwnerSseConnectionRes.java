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
@Schema(description = "SSE 연결 현황 1건")
public class OwnerSseConnectionRes {

    @Schema(description = "구독 ID", example = "a1b2c3d4-e5f6-7890-abcd-ef1234567890")
    private String subscriptionId;

    @Schema(description = "기관(학교) OID", example = "101")
    private Integer schoolOid;

    @Schema(description = "회원 OID", example = "456")
    private Integer memberOid;
}
