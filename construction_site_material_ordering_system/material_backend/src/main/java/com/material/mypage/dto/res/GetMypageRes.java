package com.material.mypage.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetMypageRes {

    @Schema(description = "유저 PK")
    private Long uid;

    @Schema(description = "이름")
    private String uname;

    @Schema(description = "연락처")
    private String uphone;

    @Schema(description = "이메일")
    private String uemail;
    
    @Schema(description = "회사명")
    private String companyName;

    @Schema(description = "대표자")
    private String ceoName;

    @Schema(description = "관리자(lv1) 여부")
    private Boolean isAdmin = false;

    @Schema(description = "CEO(lv2) 여부")
    private Boolean isCEO = false;

    @Schema(description = "회사 정보")
    private CompanyInfoRes companyInfo;
    
    @Schema(description = "소속현장 목록")
    private GetMypageSiteListCountRes sites;

    @Schema(description = "회사 소유 여부")
    private Boolean hasCompany = false;
}
