package com.material.vendor.dto.req;

import com.material.common.PaginationReq;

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
public class GetVendorReq extends PaginationReq {

    @Schema(description = "현장 ID")
    private Long siteId;

    @Schema(description = "상태 (0 전체 / 1 활성 / 2 비활성)")
    private String gubun = "";

    @Schema(description = "검색어 (거래처명, 담당자명)")
    private String keyword = "";
}
