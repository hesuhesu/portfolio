package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InstructionListItemRes {

    @Schema(description = "지시사항 PK")
    private Long id;

    @Schema(description = "지시사항 ID")
    private String instructionId;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "작성자")
    private String author;

    @Schema(description = "작성일시")
    private LocalDateTime createdAt;
}
