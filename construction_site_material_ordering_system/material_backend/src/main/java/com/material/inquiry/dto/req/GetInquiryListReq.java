package com.material.inquiry.dto.req;

import com.material.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetInquiryListReq extends PaginationReq {
    @Schema(description = "상태 (1 전체 / 2 확인완료 / 3 대기)")
    private Long gubun;
}
