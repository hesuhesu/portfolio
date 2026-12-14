package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DecisionLogUpdateReq {

    @NotNull(message = "판단로그 PK는 필수입니다.")
    @Schema(description = "판단로그 PK")
    private Long id;

    @NotBlank(message = "판단로그 ID는 필수입니다.")
    @Schema(description = "판단로그 ID", example = "SP-2026-014")
    private String logId;

    @NotBlank(message = "관련 INV는 필수입니다.")
    @Schema(description = "관련 INV", example = "INV-2026-0420-018")
    private String inv;

    @Schema(description = "B/L No", example = "HJSC1234567890")
    private String blNo;

    @NotBlank(message = "작성자는 필수입니다.")
    @Schema(description = "작성자", example = "이수민")
    private String author;

    @Schema(description = "내용", example = "Invoice Line 합계와 시스템 산출 금액 확인 완료")
    private String content;
}
