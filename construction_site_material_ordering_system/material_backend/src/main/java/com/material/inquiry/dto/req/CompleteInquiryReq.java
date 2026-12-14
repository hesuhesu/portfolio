package com.material.inquiry.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CompleteInquiryReq {
    @Schema(description = "확인 완료 처리 할 문의 pk")
    private Long inquiryId;
}
