package com.material.admin.account.dto.res;

import java.time.LocalDateTime;

import com.material.common.TotalCountRes;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetAdmAccountRes extends TotalCountRes{

	@Schema(description = "유저 아이디")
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
    
    @Schema(description = "회사 pk")
    private Long companyId;
	
	@Schema(description = "회사 코드")
    private String companyCode;
	
	@Schema(description = "등록일")
    private LocalDateTime createdAt;
	
	@Schema(description = "연락처")
    private String phone;
	
	@Schema(description = "이메일")
    private String email;
	
	@Schema(description = "사업자 등록번호")
    private String bizNumber;
	
	@Schema(description = "우편번호")
    private String zipcode;
	
	@Schema(description = "주소")
    private String address;
	
	@Schema(description = "상세주소")
    private String addressDetail;
		
	@Schema(description = "비고")
    private String description;
}

