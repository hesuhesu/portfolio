package com.hanahearing.mainpage.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "메인페이지 메모 상세 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetMainPageMemoDetailReq {
    @Schema(description = "메모ID")
    private Long memoId;
}
