package com.material.site.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SetSiteReq {

    @Schema(description = "현장 pk")
    @Hidden
    private Long siteId;

    @Schema(description = "연결 될 회사 pk")
    @NotNull(message = "회사 ID를 입력해주세요.")
    @Positive(message = "회사 ID는 양수여야 합니다.")
    private Long companyId;

    @Schema(description = "현장명")
    @NotBlank(message = "현장명을 입력해주세요.")
    private String siteName;

    @Schema(description = "현장코드")
    @Hidden
    private String siteCode;

    @Schema(description = "대표 관리자")
    @NotBlank(message = "대표관리자를 입력해주세요.")
    private String managers;

    @Schema(description = "우편번호")
    private String zipcode;

    @Schema(description = "주소")
    private String address;

    @Schema(description = "상세 주소")
    private String addressDetail;

    @Schema(description = "비고")
    private String description;

}
