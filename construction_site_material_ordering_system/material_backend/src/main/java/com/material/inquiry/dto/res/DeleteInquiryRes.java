package com.material.inquiry.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DeleteInquiryRes {
    @Schema(description = "삭제 성공 수 (0이면 삭제 제대로 안된 거임)")
    private Long deleteCount;
}
