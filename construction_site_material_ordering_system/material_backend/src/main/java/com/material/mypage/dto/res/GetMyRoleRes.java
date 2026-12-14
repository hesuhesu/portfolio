package com.material.mypage.dto.res;

import com.material.company.dto.res.GetCompanyRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetMyRoleRes {
    @Schema(description = "최고 관리자인지 여부")
    private Boolean isAdmin;
    @Schema(description = "회사 오너인지 여부")
    private Boolean isCEO;
    @Schema(description = "회사 정보")
    private GetCompanyRes companyInfo;
    @Schema(description = "내가 속한 현장 리스트")
    private List<MyWorkSiteRes> myWorkSiteList;
}
