package com.ctl.special.dto.res;

import com.ctl.company.dto.res.CompanyMemberRes;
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
public class CompanyInstructionListItemRes {

    @Schema(description = "지시사항 PK")
    private Long id;

    @Schema(description = "지시사항 ID")
    private String instructionId;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "작성자 (등록 회원)")
    private CompanyMemberRes createdBy;

    @Schema(description = "작성일시")
    private LocalDateTime createdAt;
}
