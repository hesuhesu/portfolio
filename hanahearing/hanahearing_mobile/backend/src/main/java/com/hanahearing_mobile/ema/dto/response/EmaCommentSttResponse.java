package com.hanahearing_mobile.ema.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 자유기술 음성 STT 응답 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmaCommentSttResponse {

    @Schema(description = "STT 변환 텍스트")
    private String text;
}
