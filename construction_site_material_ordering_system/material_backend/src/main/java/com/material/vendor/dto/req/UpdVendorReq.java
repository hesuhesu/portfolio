package com.material.vendor.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdVendorReq {
	@Schema(description = "거래처 pk")
	private Integer vendorId;
	
	@Schema(description = "대표자명")
	private String ceoName;
	
	@Schema(description = "거래처명")
    private String vendorName;
	
	@Schema(description = "담당자")
    private String managers;
	
	@Schema(description = "휴대폰")
    private String managerPhone;
	
	@Schema(description = "이메일")
    private String managerEmail;
	
	@Schema(description = "비고")
    private String description;
}
