package com.material.vendor.dto.res;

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
public class GetVendorRes {

	@Schema(description = "거래처 ID")
    private Long vendorId;
	
	@Schema(description = "소속 현장 ID")
    private Long siteId;

	@Schema(description = "거래처 명")
    private String vendorName;
	
	@Schema(description = "대표자 명")
    private String ceoName;
	
	@Schema(description = "담당자")
    private String managers;
	
	@Schema(description = "담당자 휴대폰")
    private String managerPhone;
	
	@Schema(description = "담당자 이메일")
    private String managerEmail;
	
	@Schema(description = "비고")
    private String description;
	
	@Schema(description = "생성일자")
    private LocalDateTime createdAt;
	
	@Schema(description = "최종수정일자")
    private LocalDateTime updatedAt;

	@Schema(description = "소속 현장명")
    private String siteName;
}

