package com.material.company.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SetCompanyReq {
	
	@Schema(description = "회사 pk")
    @Hidden
    private Long companyId;

	@Schema(description = "회사 명")
    @NotBlank(message = "회사명을 입력해주세요.")
    private String companyName;
	
	@Schema(description = "회사 코드")
	@Hidden
    private String companyCode;
	
	@Schema(description = "대표자 명")
    @NotBlank(message = "대표자 명을 입력해주세요.")
    private String ceoName;
	
	@Schema(description = "사업자 등록번호")
    private String bizNumber;
	
	@Schema(description = "우편번호")
    private String zipcode;
	
	@Schema(description = "주소")
    private String address;
	
	@Schema(description = "상세주소")
    private String addressDetail;
	
	@Schema(description = "연락처")
    private String phone;
	
	@Schema(description = "이메일")
    private String email;
	
	@Schema(description = "비고")
    private String description;
	
	@Hidden
    private String uid;

}
