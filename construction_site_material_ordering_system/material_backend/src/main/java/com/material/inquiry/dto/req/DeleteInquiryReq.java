package com.material.inquiry.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeleteInquiryReq {
    @Schema(description = "삭제할 문의 pk")
    private Long inquiryId;
}
