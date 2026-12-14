package com.ctl.special.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CompanyInstructionUpdateReq {

    @NotNull(message = "지시사항 PK는 필수입니다.")
    @Schema(description = "지시사항 PK")
    private Long id;

    @NotBlank(message = "지시사항 ID는 필수입니다.")
    @Schema(description = "지시사항 ID", example = "INS-2026-001")
    private String instructionId;

    @NotBlank(message = "제목은 필수입니다.")
    @Size(max = 100, message = "제목은 100자 이하여야 합니다.")
    @Schema(description = "제목", example = "서류 보완 요청")
    private String title;

    @NotBlank(message = "내용은 필수입니다.")
    @Schema(description = "내용", example = "인보이스 원본을 다시 제출해 주세요.")
    private String content;
}
