package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InstructionUpdateReq {

    @NotNull(message = "지시사항 PK는 필수입니다.")
    @Schema(description = "지시사항 PK")
    private Long id;

    @NotBlank(message = "지시사항 ID는 필수입니다.")
    @Schema(description = "지시사항 ID", example = "SP-2026-014")
    private String instructionId;

    @NotBlank(message = "제목은 필수입니다.")
    @Schema(description = "제목", example = "원산지 표기 통일 요청")
    private String title;

    @NotBlank(message = "작성자는 필수입니다.")
    @Schema(description = "작성자", example = "이수민")
    private String author;

    @Schema(description = "내용", example = "원산지 표기 형식을 국가 코드 기준으로 통일하도록 요청했습니다.")
    private String content;
}
