package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "최종 결과물")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinalResult {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "관련 업무 (progress_status 외래키)")
    private Long progressStatus;

    @Schema(description = "결과 파일 저장 url")
    private String url;

    @Schema(description = "삭제 여부 (0: 사용, 1: 삭제)")
    private Boolean isDelete;

    @Schema(description = "생성일")
    private LocalDateTime createdAt;

    @Schema(description = "수정일")
    private LocalDateTime updatedAt;
}
