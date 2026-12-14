package com.healingsam.angeljournal.user.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
@Schema(description = "하트비트 요청")
public class HeartbeatReq {
    
    @Schema(description = "회원 OID")
    private Integer memberOid;
    
    @Schema(description = "페이지 정보 (선택사항)")
    private String currentPage;
}