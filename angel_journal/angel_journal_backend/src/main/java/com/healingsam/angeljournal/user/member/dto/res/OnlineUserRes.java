package com.healingsam.angeljournal.user.member.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Schema(description = "온라인 사용자 응답")
public class OnlineUserRes {
    
    @Schema(description = "회원 OID")
    private Integer memberOid;
    
    @Schema(description = "회원 이름")
    private String memberName;
    
    @Schema(description = "마지막 활동 시간")
    private LocalDateTime lastActiveTime;
    
    @Schema(description = "현재 페이지")
    private String currentPage;
    
    @Schema(description = "온라인 상태")
    private Boolean isOnline;
}