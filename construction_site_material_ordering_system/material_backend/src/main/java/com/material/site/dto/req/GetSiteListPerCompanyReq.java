package com.material.site.dto.req;

import com.material.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetSiteListPerCompanyReq extends PaginationReq {

    @Schema(description = "구분 1: 활성, 2: 비활성 / 전체는 보내지 않아도 됨")
    private String gubun = "";

    @Schema(description = "검색어")
    private String keyword = "";

    @Schema(description = "회사 ID")
    private Long companyId;
}
