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
@Schema(description = "SSE 테스트 메시지 발송 결과")
public class OwnerSseTestMessageRes {

    @Schema(description = "대상 기관 OID", example = "101")
    private Integer schoolOid;

    @Schema(description = "전송 성공 연결 수", example = "3")
    private int sentCount;
}
