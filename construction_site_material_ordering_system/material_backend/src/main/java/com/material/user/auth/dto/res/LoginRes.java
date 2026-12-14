package com.material.user.auth.dto.res;

import java.time.LocalDateTime;

//import com.healingsam.angeljournal.common.enums.YND;
//import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoginRes {
	
    @Schema(description = "유저 pk")
    private String uid;

    @Schema(description = "이메일")
    private String uemail;
    
    @Schema(description = "이름")
    private String uname;
    
    @Schema(description = "활성화 상태")
    private String status;
    
    @Schema(description = "최종 로그인 일시")
    private LocalDateTime lastLoginAt;
    
    @Schema(description = "회사명")
    private String companyName;
    
    @Schema(description = "대표자")
    private String ceoName;   
    
    @Schema(description = "엑세스 토큰")
    private String accessToken;   
    
    @Schema(description = "활성화 상태 0: 대기, 1: 승인, 2:반려")
    private String ustatus;   
    
    @Schema(description = "회사가 있는가")
    private boolean hasCompany = false;
    
    @Schema(description = "관리자인지아닌지")
    private String adminYn = "N";
    
}
