package com.material.admin.company.dto.res;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetAdmCompanyRes {

	@Schema(description = "회사 pk")
    private Long companyId;
	
	@Schema(description = "회사 명")
    private String companyName;
	
	@Schema(description = "활성화 상태 1 : 활성, 2 : 비활성")
    private String status;
	
	@Schema(description = "보유현장개수")
    private int siteCount;
	
	@Schema(description = "회사 코드")
    private String companyCode;
	
	@Schema(description = "등록일")
    private LocalDateTime createdAt;
	
	@Schema(description = "대표자 명")
    private String ceoName;
	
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

