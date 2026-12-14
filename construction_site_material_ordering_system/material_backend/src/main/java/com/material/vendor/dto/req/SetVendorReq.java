package com.material.vendor.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SetVendorReq {

    @Hidden
    private Long vendorId;

    @NotNull(message = "현장 ID를 입력해주세요.")
    private Long siteId;
    
    @NotBlank(message = "대표자명을 입력해주세요.")
    private String ceoName;

    @NotBlank(message = "거래처명을 입력해주세요.")
    private String vendorName;

    @Schema(description = "담당자 명")
    private String managers;
    
    @Schema(description = "휴대폰")
    private String managerPhone;
    
    @Schema(description = "이메일")
    private String managerEmail;
    
    @Schema(description = "비고")
    private String description;
}


