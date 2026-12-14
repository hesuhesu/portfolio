package com.material.admin.company.dto.req;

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
public class GetAdmCompanyReq extends PaginationReq {

    @Schema(description = "회사명")
    private String keyword = "";

    @Schema(description = "활설화 상태 ('' 전체 / 1 활성 / 2 비활성화)")
    private String gubun = "";
}
