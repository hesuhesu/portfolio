package com.material.admin.account.dto.req;

import com.material.common.PaginationReq;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetAdmAccountReq extends PaginationReq {

    @Schema(description = "회사명")
    private String keyword = "";

    @Schema(description = "상태 (1 대기 / 2 승인 / 3 거절). 빈 문자열이면 전체")
    private String gubun = "";
}
