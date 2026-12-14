package com.hanahearing_mobile.ema.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/** EMA 자유기술 STT 초안 → Haiku 텍스트 보정 요청 */
@Data
public class CommentRefineRequest {

    @NotBlank
    @Size(max = 50_000)
    @Schema(description = "보정할 전사 초안(이번 녹음 구간)")
    private String transcript;
}
