package com.material.site.dto.res;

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
public class GetSiteResOld {

    @Schema(description = "현장 PK")
    private Long siteId;

    @Schema(description = "현장명")
    private String siteName;

    @Schema(description = "현장 코드")
    private String siteCode;

    @Schema(description = "현장 상태 (1: 활성, 2: 비활성)")
    private String status;

    @Schema(description = "대표 관리자 (쉼표 구분)")
    private String managers;

    @Schema(description = "대표 관리자 uid")
    private String managersUid;

    @Schema(description = "lv3 유저 수")
    private Long lv3UserCount;

    @Schema(description = "우편번호")
    private String zipcode;

    @Schema(description = "주소")
    private String address;

    @Schema(description = "상세 주소")
    private String addressDetail;

    @Schema(description = "비고")
    private String description;

    @Schema(description = "등록일")
    private LocalDateTime createdAt;

    @Schema(description = "수정일")
    private LocalDateTime updatedAt;


    /** ----- 조인된 회사 정보 ----- */

    @Schema(description = "회사 PK")
    private Long companyId;

    @Schema(description = "회사명")
    private String companyName;

    @Schema(description = "회사 코드")
    private String companyCode;

    @Schema(description = "대표자명")
    private String ceoName;

    @Schema(description = "회사 연락처")
    private String phone;

    @Schema(description = "회사 이메일")
    private String email;

    @Schema(description = "사업자 등록번호")
    private String bizNumber;
}
